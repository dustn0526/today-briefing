"use client";

import { useEffect, useState } from "react";
import { formatDate } from "@/lib/utils";
import { Sun } from "lucide-react";

export default function Header() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const timeStr = time.toLocaleTimeString("ko-KR", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });

  return (
    <header className="flex items-center justify-between py-6">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white">
          <Sun className="h-5 w-5" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-slate-800">오늘 하루</h1>
          <p className="text-sm text-slate-400">AI 모닝 브리핑</p>
        </div>
      </div>
      <div className="text-right">
        <time className="text-sm text-slate-500">{formatDate(time)}</time>
        <p className="text-xs text-slate-400">{timeStr}</p>
      </div>
    </header>
  );
}
