import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { refreshAccessToken } from "@/lib/google-auth";
import type { CalendarEvent } from "@/types";

async function fetchCalendarEvents(accessToken: string) {
  const now = new Date();
  const startOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate()).toISOString();
  const endOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 23, 59, 59).toISOString();

  const params = new URLSearchParams({
    timeMin: startOfDay,
    timeMax: endOfDay,
    singleEvents: "true",
    orderBy: "startTime",
  });

  const res = await fetch(
    `https://www.googleapis.com/calendar/v3/calendars/primary/events?${params}`,
    { headers: { Authorization: `Bearer ${accessToken}` } }
  );

  return res;
}

export async function GET() {
  const cookieStore = await cookies();
  let accessToken = cookieStore.get("google_access_token")?.value;
  const refreshToken = cookieStore.get("google_refresh_token")?.value;

  if (!accessToken && !refreshToken) {
    return NextResponse.json({ error: "not_authenticated", events: [] }, { status: 401 });
  }

  // 토큰 만료 시 리프레시
  if (!accessToken && refreshToken) {
    const tokens = await refreshAccessToken(refreshToken);
    if (tokens.access_token) {
      accessToken = tokens.access_token;
    } else {
      return NextResponse.json({ error: "token_refresh_failed", events: [] }, { status: 401 });
    }
  }

  try {
    let res = await fetchCalendarEvents(accessToken!);

    // 401이면 리프레시 시도
    if (res.status === 401 && refreshToken) {
      const tokens = await refreshAccessToken(refreshToken);
      if (tokens.access_token) {
        accessToken = tokens.access_token;
        res = await fetchCalendarEvents(accessToken!);
      }
    }

    if (!res.ok) {
      return NextResponse.json({ error: "calendar_fetch_failed", events: [] }, { status: 502 });
    }

    const data = await res.json();
    const now = new Date();

    const events: CalendarEvent[] = (data.items || [])
      .filter((item: { status?: string }) => item.status !== "cancelled")
      .map((item: { id: string; summary?: string; start: { dateTime?: string; date?: string }; end: { dateTime?: string; date?: string }; location?: string }, index: number, arr: { start: { dateTime?: string; date?: string } }[]) => {
        const startTime = item.start.dateTime || item.start.date || "";
        const endTime = item.end.dateTime || item.end.date || "";
        const eventStart = new Date(startTime);

        // 현재 시간 이후의 가장 가까운 일정 찾기
        const isNext =
          eventStart > now &&
          !arr.slice(0, index).some((prev: { start: { dateTime?: string; date?: string } }) => {
            const prevStart = new Date(prev.start.dateTime || prev.start.date || "");
            return prevStart > now;
          });

        return {
          id: item.id,
          title: item.summary || "(제목 없음)",
          startTime,
          endTime,
          location: item.location,
          isNext,
        };
      });

    return NextResponse.json({ events });
  } catch {
    return NextResponse.json({ error: "calendar_error", events: [] }, { status: 500 });
  }
}
