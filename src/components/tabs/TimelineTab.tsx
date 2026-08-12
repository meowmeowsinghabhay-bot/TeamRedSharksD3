"use client";

import { useState } from "react";
import { useLectureStore } from "@/store/lectureStore";

export default function TimelineTab() {
  const [loading, setLoading] = useState(false);
  const fullTranscript = useLectureStore((s) => s.fullTranscript);
  const timeline = useLectureStore((s) => s.timeline);
  const recordingStartTime = useLectureStore((s) => s.recordingStartTime);
  const setTimeline = useLectureStore((s) => s.setTimeline);

  const generateTimeline = async () => {
    if (!fullTranscript) return;
    setLoading(true);
    try {
      const durationMinutes = recordingStartTime
        ? Math.ceil((Date.now() - recordingStartTime) / 60000)
        : 30;
      const res = await fetch("/api/timeline", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ transcript: fullTranscript, durationMinutes }),
      });
      const data = await res.json();
      if (data.timeline) setTimeline(data.timeline);
    } catch {
      // Silently fail
    } finally {
      setLoading(false);
    }
  };

  if (!fullTranscript) {
    return (
      <div className="flex h-full flex-col items-center justify-center text-slate-400">
        <div className="mb-4 text-5xl">⏱️</div>
        <p>Record a lecture first to generate a timeline</p>
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col">
      {timeline.length === 0 && (
        <div className="mb-4">
          <button
            onClick={generateTimeline}
            disabled={loading}
            className="rounded-lg bg-primary-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-primary-700 disabled:opacity-50"
          >
            {loading ? "Generating..." : "Generate Timeline"}
          </button>
        </div>
      )}

      {timeline.length > 0 ? (
        <div className="flex-1 space-y-0 overflow-y-auto rounded-xl border border-slate-200 bg-white p-6">
          {timeline.map((segment, i) => (
            <div key={i} className="timeline-item relative pl-10 pb-8">
              <div className="absolute left-0 top-1 flex h-8 w-8 items-center justify-center rounded-full bg-primary-100 text-xs font-bold text-primary-700">
                {i + 1}
              </div>
              <div className="text-xs font-mono text-primary-600">
                {segment.startTime} – {segment.endTime}
              </div>
              <h3 className="mt-1 text-base font-semibold text-slate-800">{segment.title}</h3>
              <p className="mt-1 text-sm text-slate-500">{segment.description}</p>
            </div>
          ))}
        </div>
      ) : (
        <div className="flex flex-1 items-center justify-center text-slate-400">
          <p>Click &quot;Generate Timeline&quot; to see topic segments</p>
        </div>
      )}
    </div>
  );
}
