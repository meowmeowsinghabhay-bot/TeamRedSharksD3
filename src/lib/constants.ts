export const LANGUAGES = [
  { code: "en", label: "English", native: "English" },
  { code: "hi", label: "Hindi", native: "हिन्दी" },
  { code: "bn", label: "Bangla", native: "বাংলা" },
  { code: "ar", label: "Arabic", native: "العربية" },
] as const;

export type LanguageCode = (typeof LANGUAGES)[number]["code"];

export const LANGUAGE_NAMES: Record<LanguageCode, string> = {
  en: "English",
  hi: "Hindi",
  bn: "Bangla",
  ar: "Arabic",
};

export const IMPORTANT_KEYWORDS = [
  "important",
  "this is important",
  "note this down",
  "this might come in the exam",
  "remember this",
  "pay attention",
  "key point",
  "exam question",
  "write this down",
  "very important",
  "must remember",
  "critical",
];

export const TABS = [
  { id: "live", label: "Live Captions", icon: "🎙️" },
  { id: "notes", label: "Class Notes", icon: "📝" },
  { id: "mindmap", label: "Mindmap", icon: "🧠" },
  { id: "timeline", label: "Timeline", icon: "⏱️" },
  { id: "important", label: "Important", icon: "⭐" },
  { id: "exam", label: "Exam Notes", icon: "📋" },
  { id: "revision", label: "Revision", icon: "📄" },
  { id: "explain", label: "Explain Back", icon: "💬" },
  { id: "chat", label: "Ask AI", icon: "🤖" },
  { id: "board", label: "Board Capture", icon: "📷" },
] as const;

export type TabId = (typeof TABS)[number]["id"];
