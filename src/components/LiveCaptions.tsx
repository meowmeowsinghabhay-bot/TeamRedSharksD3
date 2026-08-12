"use client";

import { useEffect, useRef } from "react";
import { useLectureStore } from "@/store/lectureStore";
import { useSpeechRecognition } from "@/hooks/useSpeechRecognition";
import { useLiveTranslation } from "@/hooks/useLiveTranslation";
import { LANGUAGE_NAMES } from "@/lib/constants";

export default function LiveCaptions() {
  const segments = useLectureStore((s) => s.segments);
  const targetLanguage = useLectureStore((s) => s.targetLanguage);
  const isRecording = useLectureStore((s) => s.isRecording);
  const translationError = useLectureStore((s) => s.translationError);
  const scrollRef = useRef<HTMLDivElement>(null);
  const { isSupported, error, isListening } = useSpeechRecognition();
  useLiveTranslation();

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [segments]);

  const displaySegments = segments.filter(
    (s) => s.isFinal || s === segments[segments.length - 1]
  );

  return (
    <div className="flex h-full flex-col">
      {!isSupported && (
        <div className="mb-4 rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
          Speech recognition requires Chrome or Edge. Safari and Firefox have limited support.
        </div>
      )}

      {translationError && (
        <div className="mb-4 rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
          <strong>Translation unavailable:</strong> {translationError}
        </div>
      )}

      {error && (
        <div className="mb-4 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {error}
        </div>
      )}

      {isRecording && (
        <div className="mb-3 flex items-center gap-2 text-xs text-slate-500">
          <span
            className={`h-2 w-2 rounded-full ${isListening ? "animate-pulse bg-green-500" : "bg-amber-400"}`}
          />
          {isListening
            ? `Listening… translating to ${LANGUAGE_NAMES[targetLanguage]}`
            : "Reconnecting microphone…"}
        </div>
      )}

      {!isRecording && segments.length === 0 && (
        <div className="flex flex-1 flex-col items-center justify-center text-center text-slate-400">
          <div className="mb-4 text-6xl">🎙️</div>
          <p className="text-lg font-medium">Ready to capture your lecture</p>
          <p className="mt-1 text-sm">
            Click &quot;Start Lecture&quot; to begin live transcription and translation
          </p>
          <p className="mt-2 text-xs">
            Tip: speak clearly, stay close to the mic, use Chrome or Edge
          </p>
        </div>
      )}

      <div
        ref={scrollRef}
        className="caption-scroll flex-1 space-y-3 overflow-y-auto rounded-xl border border-slate-200 bg-white p-6"
      >
        {displaySegments.map((segment) => (
          <div key={segment.id} className="space-y-1">
            <p
              className={`text-base leading-relaxed text-slate-800 ${!segment.isFinal ? "italic opacity-60" : ""}`}
            >
              {segment.isImportant && <span className="mr-1">⭐</span>}
              {segment.text}
            </p>
            {targetLanguage !== "en" && (
              <p
                className={`text-base leading-relaxed text-primary-600 ${!segment.isFinal ? "italic opacity-60" : ""}`}
              >
                {segment.translatedText || (
                  <span className="text-slate-300">
                    {segment.isFinal ? "Translating…" : "…"}
                  </span>
                )}
              </p>
            )}
          </div>
        ))}

        {isRecording && segments.length === 0 && (
          <div className="flex items-center gap-2 text-slate-400">
            <span className="h-2 w-2 animate-pulse rounded-full bg-primary-400" />
            Listening for speech…
          </div>
        )}
      </div>
    </div>
  );
}
