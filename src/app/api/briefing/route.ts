import { NextResponse } from "next/server";
import { saveBriefingToNotion } from "@/lib/notion";
import type { CalendarEvent, WeatherData, NewsItem } from "@/types";

interface BriefingRequest {
  events: CalendarEvent[];
  weather: WeatherData | null;
  news: NewsItem[];
}

export async function POST(request: Request) {
  const apiKey = process.env.ANTHROPIC_API_KEY;

  if (!apiKey) {
    return NextResponse.json({ error: "API key not configured" }, { status: 500 });
  }

  try {
    const { events, weather, news }: BriefingRequest = await request.json();

    const eventsText =
      events.length > 0
        ? events
            .map(
              (e) =>
                `- ${e.title} (${new Date(e.startTime).toLocaleTimeString("ko-KR", { hour: "2-digit", minute: "2-digit", hour12: false })}${e.location ? `, ${e.location}` : ""})`
            )
            .join("\n")
        : "오늘 일정 없음";

    const weatherText = weather
      ? `현재 ${weather.temp}°C (체감 ${weather.feelsLike}°C), ${weather.condition}, 강수확률 ${weather.precipChance}%`
      : "날씨 정보 없음";

    const newsText =
      news.length > 0
        ? news.map((n) => `- [${n.category}] ${n.title}`).join("\n")
        : "뉴스 정보 없음";

    const res = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: "claude-sonnet-4-20250514",
        max_tokens: 300,
        messages: [
          {
            role: "user",
            content: `당신은 친근한 AI 비서입니다. 아래 정보를 바탕으로 오늘의 모닝 브리핑을 2~3문장으로 작성해주세요.
톤: 따뜻하고 친근하게, 한국어로. 이모지를 적절히 사용해주세요.

[오늘 일정]
${eventsText}

[현재 날씨]
${weatherText}

[주요 뉴스]
${newsText}`,
          },
        ],
      }),
    });

    if (!res.ok) {
      const err = await res.text();
      console.error("Claude API error:", err);
      return NextResponse.json({ error: "AI API error" }, { status: 502 });
    }

    const data = await res.json();
    const briefing = data.content?.[0]?.text || "브리핑을 생성할 수 없었어요.";

    // 노션에 저장 (실패해도 브리핑은 반환)
    try {
      await saveBriefingToNotion({
        briefing,
        weather: weatherText,
        events: eventsText,
        news: newsText,
      });
    } catch (e) {
      console.error("Notion save error:", e);
    }

    return NextResponse.json({ briefing });
  } catch {
    return NextResponse.json({ error: "Failed to generate briefing" }, { status: 500 });
  }
}
