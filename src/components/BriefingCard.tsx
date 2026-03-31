"use client";

import { RefreshCw, Sparkles } from "lucide-react";

interface BriefingCardProps {
  briefing: string;
  isLoading: boolean;
  hasGenerated: boolean;
  onGenerate: () => void;
}

export default function BriefingCard({ briefing, isLoading, hasGenerated, onGenerate }: BriefingCardProps) {
  return (
    <div className="rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-500 p-6 text-white shadow-lg">
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Sparkles className="h-5 w-5" />
          <span className="font-semibold">오늘의 브리핑</span>
        </div>
        {hasGenerated && (
          <button
            onClick={onGenerate}
            disabled={isLoading}
            className="rounded-lg p-2 transition-colors hover:bg-white/20 disabled:opacity-50"
            aria-label="브리핑 새로고침"
          >
            <RefreshCw className={`h-4 w-4 ${isLoading ? "animate-spin" : ""}`} />
          </button>
        )}
      </div>
      {isLoading ? (
        <div className="space-y-2">
          <div className="h-4 w-3/4 animate-pulse rounded bg-white/30" />
          <div className="h-4 w-1/2 animate-pulse rounded bg-white/30" />
        </div>
      ) : hasGenerated ? (
        <p className="text-lg leading-relaxed">{briefing}</p>
      ) : (
        <button
          onClick={onGenerate}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-white/15 py-3 text-base font-medium transition-colors hover:bg-white/25"
        >
          <Sparkles className="h-4 w-4" />
          AI 브리핑 생성하기
        </button>
      )}
    </div>
  );
}
