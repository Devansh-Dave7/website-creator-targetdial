"use client";
import { useMemo, useState } from "react";

type Viewport = "desktop" | "tablet" | "mobile";
const WIDTHS: Record<Viewport, number> = { desktop: 1440, tablet: 820, mobile: 390 };

export function PreviewPanel({ html }: { html: string }) {
  const [viewport, setViewport] = useState<Viewport>("desktop");
  const width = WIDTHS[viewport];

  const containerStyle = useMemo(
    () => ({
      width: `${width}px`,
      maxWidth: "100%",
      height: "100%"
    }),
    [width]
  );

  return (
    <div className="h-full flex flex-col bg-[var(--paper-dark)]">
      <div className="h-12 flex items-center justify-between px-4 border-b border-[var(--ink-hair)]/40 bg-[var(--paper-light)]">
        <span className="text-[10px] font-mono uppercase tracking-[0.16em] text-[var(--ink-muted)]">
          Live Preview
        </span>
        <div className="flex items-center gap-1 border border-[var(--ink-hair)]/40 rounded-sm p-0.5">
          {(["desktop", "tablet", "mobile"] as Viewport[]).map((v) => (
            <button
              key={v}
              onClick={() => setViewport(v)}
              className={`px-2.5 py-1 text-[10px] font-mono uppercase tracking-[0.14em] transition-colors ${
                viewport === v
                  ? "bg-[var(--ink)] text-[var(--paper-light)]"
                  : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
              }`}
            >
              {v}
            </button>
          ))}
        </div>
      </div>
      <div className="flex-1 min-h-0 overflow-auto flex items-start justify-center p-4">
        <div
          className="bg-white border border-[var(--ink-hair)]/30 shadow-sm transition-all duration-300 ease-out"
          style={containerStyle}
        >
          <iframe
            title="Site preview"
            srcDoc={html}
            sandbox="allow-same-origin allow-scripts"
            className="w-full h-full bg-white border-0"
          />
        </div>
      </div>
    </div>
  );
}
