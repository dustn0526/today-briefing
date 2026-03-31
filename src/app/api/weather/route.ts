import { NextResponse } from "next/server";
import type { WeatherData, ForecastDay } from "@/types";

function getCondition(id: number): WeatherData["condition"] {
  if (id >= 200 && id < 600) return "rainy";
  if (id >= 600 && id < 700) return "snowy";
  if (id >= 801) return "cloudy";
  return "sunny";
}

function getTip(weather: WeatherData): string {
  const tips: string[] = [];
  if (weather.precipChance >= 50) tips.push("우산 챙기세요! ☂️");
  if (weather.temp < 5) tips.push("따뜻하게 입으세요! 🧣");
  if (weather.temp > 30) tips.push("더위 조심하세요! 💧");
  if (tips.length === 0) tips.push("오늘 외출하기 좋은 날씨예요! 😊");
  return tips.join(" ");
}

const dayNames = ["일", "월", "화", "수", "목", "금", "토"];

export async function GET() {
  const apiKey = process.env.OPENWEATHER_API_KEY;

  if (!apiKey) {
    return NextResponse.json({ error: "API key not configured" }, { status: 500 });
  }

  try {
    const lat = 37.5665;
    const lon = 126.978;

    const [currentRes, forecastRes] = await Promise.all([
      fetch(
        `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric&lang=kr`
      ),
      fetch(
        `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric&lang=kr`
      ),
    ]);

    if (!currentRes.ok || !forecastRes.ok) {
      return NextResponse.json({ error: "Weather API error" }, { status: 502 });
    }

    const current = await currentRes.json();
    const forecastData = await forecastRes.json();
    const allForecasts = forecastData.list || [];

    // 오늘 날짜
    const todayStr = new Date().toISOString().split("T")[0];

    // 오늘 예보
    const todayForecasts = allForecasts.filter(
      (f: { dt_txt: string }) => f.dt_txt.startsWith(todayStr)
    );
    const todayTemps = todayForecasts.map((f: { main: { temp: number } }) => f.main.temp);
    const todayPops = todayForecasts.map((f: { pop?: number }) => (f.pop ?? 0) * 100);

    const today: WeatherData = {
      temp: Math.round(current.main.temp),
      feelsLike: Math.round(current.main.feels_like),
      high: Math.round(todayTemps.length > 0 ? Math.max(...todayTemps) : current.main.temp_max),
      low: Math.round(todayTemps.length > 0 ? Math.min(...todayTemps) : current.main.temp_min),
      condition: getCondition(current.weather[0].id),
      precipChance: Math.round(todayPops.length > 0 ? Math.max(...todayPops) : 0),
      humidity: current.main.humidity,
      tip: "",
      icon: current.weather[0].icon,
    };
    today.tip = getTip(today);

    // 일별 예보 집계 (내일부터 최대 4일)
    const dailyMap = new Map<string, { temps: number[]; pops: number[]; weatherIds: number[] }>();

    for (const f of allForecasts) {
      const dateStr = f.dt_txt.split(" ")[0];
      if (dateStr === todayStr) continue;

      if (!dailyMap.has(dateStr)) {
        dailyMap.set(dateStr, { temps: [], pops: [], weatherIds: [] });
      }
      const day = dailyMap.get(dateStr)!;
      day.temps.push(f.main.temp);
      day.pops.push((f.pop ?? 0) * 100);
      day.weatherIds.push(f.weather[0].id);
    }

    const forecast: ForecastDay[] = [];
    for (const [dateStr, data] of dailyMap) {
      if (forecast.length >= 4) break;
      const d = new Date(dateStr);
      // 가장 빈번한 날씨 ID 사용
      const mostFreqId = data.weatherIds.sort(
        (a, b) => data.weatherIds.filter((v) => v === b).length - data.weatherIds.filter((v) => v === a).length
      )[0];

      forecast.push({
        date: dateStr,
        day: dayNames[d.getDay()],
        high: Math.round(Math.max(...data.temps)),
        low: Math.round(Math.min(...data.temps)),
        condition: getCondition(mostFreqId),
        precipChance: Math.round(Math.max(...data.pops)),
      });
    }

    return NextResponse.json({ today, forecast });
  } catch {
    return NextResponse.json({ error: "Failed to fetch weather" }, { status: 500 });
  }
}
