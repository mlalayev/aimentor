"use client";

import { useEffect, useRef, useState } from "react";

function useTypewriter(text: string, speedMs = 24) {
  const [output, setOutput] = useState("");
  useEffect(() => {
    setOutput("");
    let i = 0;
    const id = setInterval(() => {
      i += 1;
      setOutput(text.slice(0, i));
      if (i >= text.length) clearInterval(id);
    }, speedMs);
    return () => clearInterval(id);
  }, [text, speedMs]);
  return output;
}

export default function ExamplePlayer({ prompt, steps }: { prompt: string; steps: string[] }) {
  const typedPrompt = useTypewriter(prompt, 20);
  const [revealed, setRevealed] = useState<number>(0);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setRevealed(0);
  }, [prompt, steps]);

  useEffect(() => {
    containerRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [revealed]);

  return (
    <div className="card" ref={containerRef}>
      <div style={{ fontFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace" }}>
        <div style={{ whiteSpace: "pre-wrap" }}>{typedPrompt}</div>
        <div className="list" style={{ marginTop: 12 }}>
          {steps.slice(0, revealed).map((s, i) => (
            <div key={i} className="quiz-item" style={{ whiteSpace: "pre-wrap" }}>{s}</div>
          ))}
        </div>
        <div className="row" style={{ marginTop: 12 }}>
          <button className="btn" onClick={() => setRevealed((r) => Math.max(0, r - 1))} disabled={revealed === 0}>
            Back
          </button>
          <button className="btn btn-primary" onClick={() => setRevealed((r) => Math.min(steps.length, r + 1))} disabled={revealed >= steps.length}>
            Next step
          </button>
        </div>
      </div>
    </div>
  );
}




