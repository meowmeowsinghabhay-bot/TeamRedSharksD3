"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { TABS, TabId } from "@/lib/constants";
import { useAuthStore } from "@/store/authStore";
import ControlPanel from "@/components/ControlPanel";
import LanguageSelector from "@/components/LanguageSelector";
import LiveCaptions from "@/components/LiveCaptions";
import NotesTab from "@/components/tabs/NotesTab";
import MindmapTab from "@/components/tabs/MindmapTab";
import TimelineTab from "@/components/tabs/TimelineTab";
import ImportantTab from "@/components/tabs/ImportantTab";
import ExamTab from "@/components/tabs/ExamTab";
import RevisionTab from "@/components/tabs/RevisionTab";
import ExplainBackTab from "@/components/tabs/ExplainBackTab";
import ChatTab from "@/components/tabs/ChatTab";
import BoardTab from "@/components/tabs/BoardTab";
import ThemeToggle from "@/components/ThemeToggle";
import SaveLectureButton from "@/components/SaveLectureButton";
import GenerateAllButton from "@/components/GenerateAllButton";
import SavedLecturesPanel from "@/components/SavedLecturesPanel";

const TAB_COMPONENTS: Record<TabId, React.ComponentType> = {
  live: LiveCaptions,
  notes: NotesTab,
  mindmap: MindmapTab,
  timeline: TimelineTab,
  important: ImportantTab,
  exam: ExamTab,
  revision: RevisionTab,
  explain: ExplainBackTab,
  chat: ChatTab,
  board: BoardTab,
};

const STUDENT_TABS: TabId[] = ["live", "notes", "mindmap", "timeline", "important", "exam", "revision", "explain", "chat"];
const TEACHER_TABS: TabId[] = [...STUDENT_TABS, "board"];

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState<TabId>("live");
  const [ready, setReady] = useState(false);
  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);
  const router = useRouter();

  useEffect(() => {
    if (!user) {
      router.replace("/");
    } else {
      setReady(true);
    }
  }, [user, router]);

  if (!ready || !user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-app text-app-muted">
        Loading…
      </div>
    );
  }

  const visibleTabs = TABS.filter((t) =>
    user.role === "teacher" ? TEACHER_TABS.includes(t.id) : STUDENT_TABS.includes(t.id)
  );
  const ActiveComponent = TAB_COMPONENTS[activeTab];

  return (
    <div className="flex min-h-screen flex-col bg-app">
      <header className="border-b border-app bg-app-card/90 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 md:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-600 text-sm font-bold text-white">
              IC
            </div>
            <div>
              <h1 className="font-display text-lg font-semibold text-app">IntelliClassroom</h1>
              <p className="text-xs text-app-muted">
                {user.role === "teacher" ? "Teacher Portal" : "Student Portal"} · {user.displayName}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-end gap-2 md:gap-3">
            <LanguageSelector />
            <ControlPanel />
            <SaveLectureButton />
            {user.role === "teacher" && <GenerateAllButton />}
            <SavedLecturesPanel />
            <ThemeToggle />
            <button
              onClick={() => {
                logout();
                router.push("/");
              }}
              className="rounded-lg border border-app px-3 py-2 text-sm text-app-muted transition hover:text-red-500"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto flex w-full max-w-7xl flex-1">
        <nav className="hidden w-56 shrink-0 border-r border-app bg-app-card py-4 md:block">
          <ul className="space-y-0.5 px-3">
            {visibleTabs.map((tab) => (
              <li key={tab.id}>
                <button
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-sm transition ${
                    activeTab === tab.id
                      ? "bg-accent-soft font-medium text-brand-700 dark:text-brand-300"
                      : "text-app-muted hover:bg-app-secondary hover:text-app"
                  }`}
                >
                  <span className="text-base">{tab.icon}</span>
                  <span>{tab.label}</span>
                </button>
              </li>
            ))}
          </ul>
        </nav>

        {/* Mobile tab bar */}
        <div className="fixed bottom-0 left-0 right-0 z-40 flex overflow-x-auto border-t border-app bg-app-card p-2 md:hidden">
          {visibleTabs.slice(0, 6).map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`shrink-0 rounded-lg px-3 py-2 text-xs ${
                activeTab === tab.id ? "bg-accent-soft text-brand-700" : "text-app-muted"
              }`}
            >
              {tab.icon} {tab.label.split(" ")[0]}
            </button>
          ))}
        </div>

        <main className="flex-1 p-4 pb-20 md:p-6" style={{ minHeight: "calc(100vh - 65px)" }}>
          <div className="mb-4 md:hidden">
            <select
              value={activeTab}
              onChange={(e) => setActiveTab(e.target.value as TabId)}
              className="w-full rounded-lg border border-app bg-app-card px-3 py-2 text-sm text-app"
            >
              {visibleTabs.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.icon} {t.label}
                </option>
              ))}
            </select>
          </div>
          <ActiveComponent />
        </main>
      </div>
    </div>
  );
}
