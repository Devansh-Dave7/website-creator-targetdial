"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { FormProvider, useForm } from "react-hook-form";
import { POSITIVELY_CLEAN_DEFAULTS } from "@/lib/templates/positively-clean/defaults";
import { POSITIVELY_CLEAN_FORM } from "@/lib/templates/positively-clean/schema";
import type { PositivelyCleanData } from "@/lib/templates/positively-clean/schema";
import { createClientRenderer } from "@/lib/render-client";
import { mergeConfig } from "@/lib/merge";
import { useDebouncedValue } from "@/lib/hooks/useDebouncedValue";
import { FormPanel } from "./FormPanel";
import { PreviewPanel } from "./PreviewPanel";

type Props = {
  projectId: string;
  projectName: string;
  initialConfig: unknown;
  templateSource: string;
  css: string;
  js: string;
  symbolDefs: string;
};

type SaveState = "idle" | "saving" | "saved" | "error";

export function EditorClient({
  projectId,
  projectName,
  initialConfig,
  templateSource,
  css,
  js,
  symbolDefs
}: Props) {
  const initialData = useMemo(
    () => mergeConfig(POSITIVELY_CLEAN_DEFAULTS, initialConfig ?? {}),
    [initialConfig]
  ) as PositivelyCleanData;

  const methods = useForm<PositivelyCleanData>({
    defaultValues: initialData,
    mode: "onChange"
  });

  const data = methods.watch();
  const debouncedForRender = useDebouncedValue(data, 200);
  const debouncedForSave = useDebouncedValue(data, 800);

  const render = useMemo(
    () => createClientRenderer({ templateSource, css, js, symbolDefs, defaults: POSITIVELY_CLEAN_DEFAULTS }),
    [templateSource, css, js, symbolDefs]
  );

  const html = useMemo(() => {
    try {
      return render(debouncedForRender);
    } catch (e) {
      return `<pre style="padding:24px;font:14px/1.5 ui-monospace,monospace;color:#a33d1a">${
        (e as Error).message
      }</pre>`;
    }
  }, [render, debouncedForRender]);

  const [saveState, setSaveState] = useState<SaveState>("idle");
  const [saveError, setSaveError] = useState<string | null>(null);
  const firstSaveSkipped = useRef(false);
  const lastSentRef = useRef<string>("");

  useEffect(() => {
    if (!firstSaveSkipped.current) {
      firstSaveSkipped.current = true;
      return;
    }
    const payload = JSON.stringify({ config: debouncedForSave });
    if (payload === lastSentRef.current) return;
    lastSentRef.current = payload;

    const ac = new AbortController();
    setSaveState("saving");
    setSaveError(null);
    fetch(`/api/projects/${projectId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: payload,
      signal: ac.signal
    })
      .then(async (res) => {
        if (!res.ok) {
          const body = await res.json().catch(() => ({}));
          throw new Error(body.error ?? `Save failed (${res.status})`);
        }
        setSaveState("saved");
      })
      .catch((e) => {
        if (ac.signal.aborted) return;
        setSaveError((e as Error).message);
        setSaveState("error");
      });
    return () => ac.abort();
  }, [debouncedForSave, projectId]);

  const displayName = data?.business?.name || projectName;

  return (
    <FormProvider {...methods}>
      <div className="h-screen flex flex-col bg-[var(--paper)]">
        <Toolbar
          projectId={projectId}
          name={displayName}
          saveState={saveState}
          saveError={saveError}
        />
        <div className="flex-1 min-h-0 grid grid-cols-[minmax(360px,420px)_1fr]">
          <div className="border-r border-[var(--ink-hair)]/40 overflow-hidden bg-[var(--paper)]">
            <FormPanel groups={POSITIVELY_CLEAN_FORM} projectId={projectId} />
          </div>
          <div className="min-h-0 overflow-hidden">
            <PreviewPanel html={html} />
          </div>
        </div>
      </div>
    </FormProvider>
  );
}

function Toolbar({
  projectId,
  name,
  saveState,
  saveError
}: {
  projectId: string;
  name: string;
  saveState: SaveState;
  saveError: string | null;
}) {
  return (
    <header className="h-12 shrink-0 flex items-center justify-between px-4 border-b border-[var(--ink-hair)]/40 bg-[var(--paper-light)]">
      <div className="flex items-center gap-4">
        <Link
          href="/"
          className="text-[10px] font-mono uppercase tracking-[0.16em] text-[var(--ink-muted)] hover:text-[var(--ink)]"
        >
          ← Index
        </Link>
        <span className="text-[var(--ink-hair)] opacity-60">/</span>
        <span
          className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--ink-muted)]"
        >
          Editor
        </span>
        <span className="text-[var(--ink-hair)] opacity-60">·</span>
        <span className="font-display text-base truncate max-w-[260px]">{name}</span>
      </div>
      <div className="flex items-center gap-4">
        <SaveIndicator state={saveState} error={saveError} />
        <a
          href={`/preview/${projectId}`}
          target="_blank"
          rel="noreferrer"
          className="text-[10px] font-mono uppercase tracking-[0.16em] text-[var(--ink-muted)] hover:text-[var(--ink)]"
        >
          Preview ↗
        </a>
        <a
          href={`/api/export/${projectId}`}
          className="inline-flex items-center gap-2 px-3 py-1.5 bg-[var(--ink)] text-[var(--paper-light)] text-[10px] font-mono uppercase tracking-[0.16em] hover:bg-[var(--sienna)] transition-colors"
        >
          Download ↓
        </a>
      </div>
    </header>
  );
}

function SaveIndicator({ state, error }: { state: SaveState; error: string | null }) {
  const label =
    state === "saving" ? "Saving…" : state === "saved" ? "Saved" : state === "error" ? "Save failed" : "";
  const color =
    state === "error" ? "var(--sienna)" : state === "saved" ? "var(--forest)" : "var(--ink-muted)";
  if (!label) return <span />;
  return (
    <span
      className="text-[10px] font-mono uppercase tracking-[0.14em]"
      style={{ color }}
      title={error ?? undefined}
    >
      · {label}
    </span>
  );
}
