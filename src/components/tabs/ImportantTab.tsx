"use client";

import { useState } from "react";
import { useLectureStore } from "@/store/lectureStore";

export default function ImportantTab() {
  const [loading, setLoading] = useState(false);
  const fullTranscript = useLectureStore((s) => s.fullTranscript);
  const importantLines = useLectureStore((s) => s.importantLines);
  const addImportantFromLLM = useLectureStore((s) => s.addImportantFromLLM);

  const runLLMPass = async () => {
    if (!fullTranscript) return;
    setLoading(true);
    try {
      const res = await fetch("/api/important-questions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ transcript: fullTranscript }),
      });
      const data = await res.json();
      if (data.lines) addImportantFromLLM(data.lines);
    } catch {
      // Silently fail
    } finally {
      setLoading(false);
    }
  };

  if (!fullTranscript) {
    return (
      <div className="flex h-full flex-col items-center justify-center text-slate-400">
        <div className="mb-4 text-5xl">⭐</div>
        <p>Record a lecture first — important lines are flagged live during recording</p>
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col">
      <div className="mb-4 flex items-center gap-3">
        <button
          onClick={runLLMPass}
          disabled={loading}
          className="rounded-lg bg-primary-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-primary-700 disabled:opacity-50"
        >
          {loading ? "Analyzing..." : "AI Deep Scan"}
        </button>
        <span className="text-xs text-slate-400">
          Live keyword detection runs automatically during recording
        </span>
      </div>

      {importantLines.length > 0 ? (
        <div className="flex-1 space-y-3 overflow-y-auto rounded-xl border border-slate-200 bg-white p-6">
          {importantLines.map((line) => (
            <div
              key={line.id}
              className="flex gap-3 rounded-lg border border-amber-100 bg-amber-50 p-4"
            >
              <span className="text-lg">⭐</span>
              <p className="text-sm leading-relaxed text-slate-700">{line.text}</p>
            </div>
          ))}
        </div>
      ) : (
        <div className="flex flex-1 items-center justify-center text-slate-400">
          <p>No important lines detected yet. They appear automatically when keywords like &quot;important&quot; or &quot;remember this&quot; are spoken.</p>
        </div>
      )}
    </div>
  );
}
