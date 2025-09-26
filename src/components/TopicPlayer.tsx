"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { TopicContent, TopicSection } from "@/lib/topics";
import ExamplePlayer from "@/components/ExamplePlayer";

function speak(text: string, onEnd?: () => void) {
  if (typeof window === "undefined") return;
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = "en-US";
  if (onEnd) utter.onend = onEnd;
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(utter);
}

export default function TopicPlayer({ topic }: { topic: TopicContent }) {
  const hasSections = Boolean(topic.sections && topic.sections.length > 0);
  const [sectionIndex, setSectionIndex] = useState(0);
  const [showExample, setShowExample] = useState(false);

  const sections: TopicSection[] = useMemo(() => {
    if (topic.sections && topic.sections.length > 0) return topic.sections;
    // fallback: derive a single pseudo-section from legacy script
    return [
      {
        sectionTitle: topic.title,
        script: topic.script ?? "",
      },
    ];
  }, [topic]);

  const current = sections[sectionIndex];
  const [exampleIndex, setExampleIndex] = useState(0);

  useEffect(() => {
    // On section change, narrate the script; when narration ends, auto-start example if available
    setExampleIndex(0);
    setShowExample(false);
    const hasExample = Boolean(current.examples && current.examples.length > 0);
    speak(current.script, hasExample ? () => setShowExample(true) : undefined);
  }, [sectionIndex, current.script, current.examples]);

  return (
    <div className="stack">
      <div className="card">
        <div className="row-between">
          <h3>{current.sectionTitle}</h3>
          <div className="row">
            <button className="btn" onClick={() => speak(current.script)}>Read again</button>
            <button className="btn" onClick={() => setSectionIndex((i) => Math.max(0, i - 1))} disabled={sectionIndex === 0}>Prev</button>
            <button className="btn btn-primary" onClick={() => setSectionIndex((i) => Math.min(sections.length - 1, i + 1))} disabled={sectionIndex >= sections.length - 1}>Next</button>
          </div>
        </div>
        {/* Script is narrated via TTS only; we intentionally hide on screen per requirement */}
        <p className="muted" style={{ marginTop: 8, display: "none" }}>{current.script}</p>
      </div>

      {current.examples && current.examples.length > 0 && (
        <div className="stack">
          <div className="row-between">
            <h4>Example</h4>
            <div className="row">
              {!showExample && (
                <button className="btn btn-primary" onClick={() => setShowExample(true)}>Start example</button>
              )}
              {showExample && (
                <>
                  <button className="btn" onClick={() => setExampleIndex((i) => Math.max(0, i - 1))} disabled={exampleIndex === 0}>Prev</button>
                  <button className="btn btn-primary" onClick={() => setExampleIndex((i) => Math.min((current.examples?.length ?? 1) - 1, i + 1))} disabled={exampleIndex >= (current.examples?.length ?? 1) - 1}>Next</button>
                </>
              )}
            </div>
          </div>
          {showExample && (
            <ExamplePlayer
              prompt={current.examples[exampleIndex].prompt}
              steps={current.examples[exampleIndex].steps}
            />
          )}
        </div>
      )}
    </div>
  );
}


