"use client";

import { NewsItem } from "@/types";
import { ChevronRight } from "lucide-react";

interface NewsCardProps {
  news: NewsItem[];
  isLoading: boolean;
}

const catColor: Record<string, string> = {
  IT: "text-[#3182f6]",
  경제: "text-[#00a86b]",
  사회: "text-[#7c5cfc]",
};

export default function NewsCard({ news, isLoading }: NewsCardProps) {
  return (
    <div className="fade-up d4 rounded-2xl bg-white px-5 py-5">
      <p className="text-[13px] font-semibold text-[#333d4b]">오늘의 뉴스</p>

      {isLoading ? (
        <div className="mt-3 space-y-2">
          {[1, 2, 3].map((i) => <div key={i} className="h-14 rounded-xl bg-[#f2f4f6] animate-pulse" />)}
        </div>
      ) : (
        <div className="mt-3 divide-y divide-[#f2f4f6]">
          {news.map((item) => (
            <a
              key={item.id}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 py-3 first:pt-0 last:pb-0"
            >
              <div className="min-w-0 flex-1">
                <p className="text-[14px] font-medium leading-snug text-[#333d4b]">{item.title}</p>
                <p className="mt-0.5 text-[12px] text-[#8b95a1]">
                  <span className={`font-semibold ${catColor[item.category] || "text-[#8b95a1]"}`}>{item.category}</span>
                  {" · "}{item.source}
                </p>
              </div>
              <ChevronRight className="h-4 w-4 shrink-0 text-[#d1d6db]" />
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
