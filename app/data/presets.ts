export interface PresetService {
  id: string;
  name: string;
  category: 'OTT' | 'AI' | 'Music' | 'Other';
  price: number; // KRW
  currency: 'KRW' | 'USD';
  icon: string;
  color: string;
  plans?: { name: string; price: number }[];
}

export const PRESET_SERVICES: PresetService[] = [
  // OTT
  { id: 'netflix', name: '넷플릭스', category: 'OTT', price: 5500, currency: 'KRW', icon: '🎬', color: '#E50914', plans: [{ name: '광고형 스탠다드', price: 5500 }, { name: '스탠다드', price: 13500 }, { name: '프리미엄', price: 17000 }] },
  { id: 'youtube-premium', name: '유튜브 프리미엄', category: 'OTT', price: 14900, currency: 'KRW', icon: '▶️', color: '#FF0000' },
  { id: 'wavve', name: '웨이브', category: 'OTT', price: 7900, currency: 'KRW', icon: '🌊', color: '#1A1A2E', plans: [{ name: '베이직', price: 7900 }, { name: '스탠다드', price: 10900 }, { name: '프리미엄', price: 13900 }] },
  { id: 'coupang-play', name: '쿠팡플레이', category: 'OTT', price: 7890, currency: 'KRW', icon: '🎥', color: '#E31837' },
  { id: 'disney-plus', name: '디즈니+', category: 'OTT', price: 9900, currency: 'KRW', icon: '🏰', color: '#113CCF', plans: [{ name: '스탠다드', price: 9900 }, { name: '프리미엄', price: 13900 }] },
  { id: 'tving', name: '티빙', category: 'OTT', price: 7900, currency: 'KRW', icon: '📺', color: '#FF0558', plans: [{ name: '베이직', price: 7900 }, { name: '스탠다드', price: 10900 }, { name: '프리미엄', price: 13900 }] },
  // AI
  { id: 'chatgpt-plus', name: 'ChatGPT Plus', category: 'AI', price: 29800, currency: 'KRW', icon: '🤖', color: '#10A37F' },
  { id: 'claude-pro', name: 'Claude Pro', category: 'AI', price: 29800, currency: 'KRW', icon: '🧠', color: '#D97706' },
  { id: 'gemini-advanced', name: 'Gemini Advanced', category: 'AI', price: 29800, currency: 'KRW', icon: '✨', color: '#4285F4' },
  { id: 'copilot-pro', name: 'Copilot Pro', category: 'AI', price: 29800, currency: 'KRW', icon: '💡', color: '#0078D4' },
  // Music
  { id: 'melon', name: '멜론', category: 'Music', price: 10900, currency: 'KRW', icon: '🍈', color: '#00CD3C' },
  { id: 'spotify', name: '스포티파이', category: 'Music', price: 10900, currency: 'KRW', icon: '🎵', color: '#1DB954' },
  { id: 'apple-music', name: '애플뮤직', category: 'Music', price: 11000, currency: 'KRW', icon: '🎶', color: '#FC3C44' },
  // Other
  { id: 'naver-plus', name: '네이버플러스', category: 'Other', price: 4900, currency: 'KRW', icon: '🟢', color: '#03C75A' },
  { id: 'coupang-wow', name: '쿠팡 로켓와우', category: 'Other', price: 7890, currency: 'KRW', icon: '🚀', color: '#E31837' },
  { id: 'icloud-plus', name: 'iCloud+', category: 'Other', price: 1100, currency: 'KRW', icon: '☁️', color: '#3693F3', plans: [{ name: '50GB', price: 1100 }, { name: '200GB', price: 3300 }, { name: '2TB', price: 11000 }] },
];

export const CATEGORY_LABELS: Record<string, string> = {
  OTT: 'OTT / 영상',
  AI: 'AI 서비스',
  Music: '음악',
  Other: '기타',
};

export const CATEGORY_COLORS: Record<string, string> = {
  OTT: '#E50914',
  AI: '#10A37F',
  Music: '#1DB954',
  Other: '#3693F3',
};
