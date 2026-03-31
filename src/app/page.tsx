"use client";

import { useEffect, useState, useCallback } from "react";
import Header from "@/components/Header";
import BriefingCard from "@/components/BriefingCard";
import CalendarCard from "@/components/CalendarCard";
import WeatherCard from "@/components/WeatherCard";
import NewsCard from "@/components/NewsCard";
import { mockNews } from "@/lib/mock-data";
import type { WeatherData, CalendarEvent, ForecastDay } from "@/types";

export default function Home() {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [forecast, setForecast] = useState<ForecastDay[]>([]);
  const [weatherLoading, setWeatherLoading] = useState(true);
  const [events, setEvents] = useState<CalendarEvent[]>([]);
  const [eventsLoading, setEventsLoading] = useState(true);
  const [isGoogleConnected, setIsGoogleConnected] = useState(false);
  const [briefing, setBriefing] = useState("");
  const [briefingLoading, setBriefingLoading] = useState(false);
  const [hasGenerated, setHasGenerated] = useState(false);

  const fetchWeather = useCallback(async () => {
    setWeatherLoading(true);
    try {
      const res = await fetch("/api/weather");
      if (res.ok) {
        const data = await res.json();
        setWeather(data.today);
        setForecast(data.forecast || []);
        return data.today;
      }
    } catch { /* */ }
    finally { setWeatherLoading(false); }
    return null;
  }, []);

  const fetchCalendar = useCallback(async () => {
    setEventsLoading(true);
    try {
      const res = await fetch("/api/calendar");
      const data = await res.json();
      if (res.ok) {
        setEvents(data.events);
        setIsGoogleConnected(true);
        return data.events;
      } else if (data.error === "not_authenticated") {
        setIsGoogleConnected(false);
      }
    } catch { /* */ }
    finally { setEventsLoading(false); }
    return [];
  }, []);

  useEffect(() => {
    fetchWeather();
    fetchCalendar();
  }, [fetchWeather, fetchCalendar]);

  const handleGenerateBriefing = async () => {
    setBriefingLoading(true);
    try {
      const res = await fetch("/api/briefing", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ events, weather, news: mockNews }),
      });
      if (res.ok) {
        const data = await res.json();
        setBriefing(data.briefing);
      } else {
        setBriefing("브리핑을 생성하지 못했어요.");
      }
    } catch {
      setBriefing("브리핑을 생성하지 못했어요.");
    } finally {
      setBriefingLoading(false);
      setHasGenerated(true);
    }
  };

  return (
    <main className="mx-auto max-w-3xl px-4 pb-16">
      <Header />
      <div className="space-y-6">
        <BriefingCard
          briefing={briefing}
          isLoading={briefingLoading}
          hasGenerated={hasGenerated}
          onGenerate={handleGenerateBriefing}
        />

        {!isGoogleConnected && !eventsLoading && (
          <a
            href="/api/auth/google"
            className="flex items-center justify-center gap-2 rounded-2xl border border-indigo-200 bg-indigo-50 px-4 py-3 text-sm font-medium text-indigo-600 transition-colors hover:bg-indigo-100"
          >
            Google 캘린더 연결하기
          </a>
        )}

        <div className="grid gap-6 md:grid-cols-2">
          <CalendarCard events={events} isLoading={eventsLoading} />
          <WeatherCard weather={weather} forecast={forecast} isLoading={weatherLoading} />
        </div>

        <NewsCard news={mockNews} isLoading={false} />

        <a
          href="https://www.notion.so/334e3e82344b800e875eeb03fdd3da07"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-1.5 rounded-2xl border border-slate-200 bg-white py-3 text-sm text-slate-500 transition-colors hover:text-slate-700 hover:border-slate-300"
        >
          📓 노션에서 브리핑 기록 보기
        </a>
      </div>
    </main>
  );
}
