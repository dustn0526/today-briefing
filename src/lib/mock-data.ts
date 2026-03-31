import { CalendarEvent, WeatherData, NewsItem } from "@/types";

const today = new Date();
const y = today.getFullYear();
const m = today.getMonth();
const d = today.getDate();

export const mockEvents: CalendarEvent[] = [
  {
    id: "1",
    title: "팀 스탠드업 미팅",
    startTime: new Date(y, m, d, 9, 30).toISOString(),
    endTime: new Date(y, m, d, 10, 0).toISOString(),
    location: "Zoom",
    isNext: true,
  },
  {
    id: "2",
    title: "기획 리뷰",
    startTime: new Date(y, m, d, 14, 0).toISOString(),
    endTime: new Date(y, m, d, 15, 0).toISOString(),
    location: "회의실 A",
    isNext: false,
  },
  {
    id: "3",
    title: "1:1 미팅",
    startTime: new Date(y, m, d, 16, 0).toISOString(),
    endTime: new Date(y, m, d, 16, 30).toISOString(),
    isNext: false,
  },
];

export const mockWeather: WeatherData = {
  temp: 18,
  feelsLike: 16,
  high: 22,
  low: 12,
  condition: "cloudy",
  precipChance: 60,
  humidity: 65,
  tip: "오후에 비 올 확률이 높아요. 우산 챙기세요! ☂️",
  icon: "04d",
};

export const mockNews: NewsItem[] = [
  {
    id: "1",
    title: "AI 에이전트 시대, 개발자 역할은 어떻게 변할까",
    summary: "AI 코딩 도구의 발전으로 개발자의 역할이 코드 작성에서 시스템 설계와 검증으로 변화하고 있다.",
    source: "GeekNews",
    url: "https://news.hada.io",
    category: "IT",
  },
  {
    id: "2",
    title: "Next.js 15.3 릴리즈 — Turbopack 정식 지원",
    summary: "Vercel이 Next.js 15.3을 발표하며 Turbopack이 정식 빌드 도구로 채택되었다.",
    source: "TechCrunch",
    url: "https://techcrunch.com",
    category: "IT",
  },
  {
    id: "3",
    title: "올해 벚꽃 개화 시기, 예년보다 일주일 빨라",
    summary: "기상청에 따르면 올해 벚꽃 개화가 평년 대비 5~7일 앞당겨질 전망이다.",
    source: "연합뉴스",
    url: "https://yonhapnews.co.kr",
    category: "사회",
  },
];

export const mockBriefing =
  "좋은 아침이에요! ☀️ 오늘 오전 9시 30분에 스탠드업 미팅이 있고, 오후 2시에 기획 리뷰가 예정되어 있어요. 오후에 비 올 확률이 60%니 우산 꼭 챙기세요. AI 업계에서 흥미로운 소식이 있으니 뉴스도 한번 확인해보세요!";
