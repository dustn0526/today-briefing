"use client";

import { CalendarEvent } from "@/types";
import { formatTime } from "@/lib/utils";
import { Calendar, MapPin } from "lucide-react";

interface CalendarCardProps {
  events: CalendarEvent[];
  isLoading: boolean;
}

export default function CalendarCard({ events, isLoading }: CalendarCardProps) {
  return (
    <div className="rounded-2xl bg-white p-6 shadow-sm border border-slate-100">
      <div className="mb-4 flex items-center gap-2">
        <Calendar className="h-5 w-5 text-indigo-500" />
        <h2 className="font-semibold text-slate-900">오늘 일정</h2>
        <span className="ml-auto rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-medium text-indigo-600">
          {events.length}개
        </span>
      </div>
      {isLoading ? (
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-16 animate-pulse rounded-xl bg-slate-100" />
          ))}
        </div>
      ) : events.length === 0 ? (
        <p className="py-8 text-center text-slate-400">오늘은 여유로운 하루예요 🌿</p>
      ) : (
        <ul className="space-y-3">
          {events.map((event) => (
            <li
              key={event.id}
              className={`rounded-xl border p-4 transition-colors ${
                event.isNext
                  ? "border-indigo-200 bg-indigo-50"
                  : "border-slate-100 bg-slate-50"
              }`}
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className={`font-medium ${event.isNext ? "text-indigo-700" : "text-slate-700"}`}>
                    {event.title}
                  </p>
                  {event.location && (
                    <p className="mt-1 flex items-center gap-1 text-xs text-slate-400">
                      <MapPin className="h-3 w-3" />
                      {event.location}
                    </p>
                  )}
                </div>
                <span className="shrink-0 text-sm text-slate-500">
                  {formatTime(event.startTime)} - {formatTime(event.endTime)}
                </span>
              </div>
              {event.isNext && (
                <span className="mt-2 inline-block rounded-full bg-indigo-100 px-2 py-0.5 text-xs font-medium text-indigo-600">
                  다음 일정
                </span>
              )}
            </li>
          ))}
        </ul>
      )}

      <a
        href="https://calendar.google.com"
        target="_blank"
        rel="noopener noreferrer"
        className="mt-4 flex items-center justify-center gap-1 text-xs text-slate-400 transition-colors hover:text-indigo-500"
      >
        Google Calendar에서 보기 →
      </a>
    </div>
  );
}
