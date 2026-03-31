"use client";

import { WeatherData, ForecastDay } from "@/types";
import { Cloud, CloudRain, Snowflake, Sun, Droplets, Thermometer } from "lucide-react";

interface WeatherCardProps {
  weather: WeatherData | null;
  forecast: ForecastDay[];
  isLoading: boolean;
}

const weatherIcons = {
  sunny: Sun,
  cloudy: Cloud,
  rainy: CloudRain,
  snowy: Snowflake,
};

const conditionEmoji: Record<string, string> = {
  sunny: "☀️",
  cloudy: "☁️",
  rainy: "🌧️",
  snowy: "❄️",
};

export default function WeatherCard({ weather, forecast, isLoading }: WeatherCardProps) {
  if (isLoading) {
    return (
      <div className="rounded-2xl bg-white p-6 shadow-sm border border-slate-100">
        <div className="h-48 animate-pulse rounded-xl bg-slate-100" />
      </div>
    );
  }

  if (!weather) {
    return (
      <div className="rounded-2xl bg-white p-6 shadow-sm border border-slate-100">
        <p className="py-8 text-center text-slate-400">날씨 정보를 불러올 수 없어요</p>
      </div>
    );
  }

  const WeatherIcon = weatherIcons[weather.condition];

  return (
    <div className="rounded-2xl bg-white p-6 shadow-sm border border-slate-100">
      <div className="mb-4 flex items-center gap-2">
        <Cloud className="h-5 w-5 text-blue-500" />
        <h2 className="font-semibold text-slate-900">현재 날씨</h2>
        <span className="ml-auto text-xs text-slate-400">서울</span>
      </div>

      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-end gap-1">
            <span className="text-5xl font-bold text-slate-900">{weather.temp}°</span>
          </div>
          <p className="mt-1 text-sm text-slate-500">
            체감 {weather.feelsLike}° · 최고 {weather.high}° / 최저 {weather.low}°
          </p>
        </div>
        <WeatherIcon className="h-16 w-16 text-blue-400" />
      </div>

      <div className="mt-4 flex gap-4">
        <div className="flex items-center gap-1.5 text-sm text-slate-500">
          <Droplets className="h-4 w-4 text-blue-400" />
          <span>강수 {weather.precipChance}%</span>
        </div>
        <div className="flex items-center gap-1.5 text-sm text-slate-500">
          <Thermometer className="h-4 w-4 text-orange-400" />
          <span>습도 {weather.humidity}%</span>
        </div>
      </div>

      {weather.tip && (
        <div className="mt-4 rounded-xl bg-amber-50 p-3 text-sm text-amber-800">
          {weather.tip}
        </div>
      )}

      {forecast.length > 0 && (
        <div className="mt-4 flex justify-around border-t border-slate-100 pt-4">
          {forecast.map((day) => (
            <div key={day.date} className="flex flex-col items-center gap-1">
              <span className="text-xs font-medium text-slate-400">{day.day}</span>
              <span className="text-lg">{conditionEmoji[day.condition] || "🌤"}</span>
              <span className="text-xs font-semibold text-slate-700">{day.high}°</span>
              <span className="text-xs text-slate-400">{day.low}°</span>
            </div>
          ))}
        </div>
      )}

      <a
        href="https://weather.naver.com"
        target="_blank"
        rel="noopener noreferrer"
        className="mt-4 flex items-center justify-center gap-1 text-xs text-slate-400 transition-colors hover:text-blue-500"
      >
        상세 날씨 보기 →
      </a>
    </div>
  );
}
