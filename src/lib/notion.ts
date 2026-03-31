import { Client } from "@notionhq/client";

const notion = new Client({ auth: process.env.NOTION_API_KEY });
const databaseId = process.env.NOTION_DATABASE_ID!;

interface BriefingRecord {
  briefing: string;
  weather: string;
  events: string;
  news: string;
}

export async function saveBriefingToNotion(record: BriefingRecord) {
  const today = new Date().toISOString().split("T")[0];

  return notion.pages.create({
    parent: { database_id: databaseId },
    properties: {
      브리핑: {
        title: [{ text: { content: record.briefing.slice(0, 2000) } }],
      },
      날짜: {
        date: { start: today },
      },
      날씨: {
        rich_text: [{ text: { content: record.weather.slice(0, 2000) } }],
      },
      일정: {
        rich_text: [{ text: { content: record.events.slice(0, 2000) } }],
      },
      뉴스: {
        rich_text: [{ text: { content: record.news.slice(0, 2000) } }],
      },
    },
  });
}

export async function getTodayBriefing() {
  const today = new Date().toISOString().split("T")[0];

  const res = await notion.databases.query({
    database_id: databaseId,
    filter: {
      property: "날짜",
      date: { equals: today },
    },
    sorts: [{ timestamp: "created_time", direction: "descending" }],
    page_size: 1,
  });

  return res.results[0] || null;
}
