import Link from "next/link";
import { supabaseServer } from "@/lib/supabase";
import type { ProjectRow } from "@/lib/types";
import { NewSiteDialog } from "@/components/new-site-dialog";
import { DeleteProjectButton } from "@/components/delete-project-button";

export const dynamic = "force-dynamic";

function formatDate(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleDateString("en-US", { year: "2-digit", month: "short", day: "2-digit" });
}

function relativeTime(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime();
  const s = Math.floor(diff / 1000);
  if (s < 60) return `${s}s ago`;
  const m = Math.floor(s / 60);
  if (m < 60) return `${m}m ago`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h}h ago`;
  const d = Math.floor(h / 24);
  if (d < 30) return `${d}d ago`;
  return formatDate(iso);
}

function todayStamp(): string {
  const d = new Date();
  const mo = d.toLocaleDateString("en-US", { month: "short" }).toUpperCase();
  const day = d.toLocaleDateString("en-US", { weekday: "short" }).toUpperCase();
  return `${day} · ${mo} · ${String(d.getDate()).padStart(2, "0")} · ${d.getFullYear()}`;
}

function isConfigured(): boolean {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY &&
      process.env.NEXT_PUBLIC_SUPABASE_URL.startsWith("https://")
  );
}

async function fetchProjects(): Promise<ProjectRow[]> {
  const db = supabaseServer();
  const { data, error } = await db
    .from("projects")
    .select("*")
    .order("updated_at", { ascending: false });
  if (error) throw error;
  return (data ?? []) as ProjectRow[];
}

export default async function DashboardPage() {
  if (!isConfigured()) return <SetupScreen />;

  let projects: ProjectRow[] = [];
  let fetchErr: string | null = null;
  try {
    projects = await fetchProjects();
  } catch (e) {
    fetchErr = (e as Error).message;
  }

  const total = projects.length;
  const byTemplate = projects.reduce<Record<string, number>>((acc, p) => {
    acc[p.template_id] = (acc[p.template_id] ?? 0) + 1;
    return acc;
  }, {});
  const templates = Object.keys(byTemplate).length;
  const lastEdited = projects[0]?.updated_at;

  return (
    <main className="min-h-screen">
      <TopBar />

      <section className="px-6 md:px-10 py-6 max-w-[1600px] mx-auto w-full">
        <StatStrip
          total={total}
          templates={templates}
          lastEdited={lastEdited}
        />

        <div className="mt-8 flex items-baseline justify-between gap-4">
          <div className="flex items-baseline gap-3">
            <h2 className="display text-2xl" style={{ lineHeight: 1 }}>Sites</h2>
            <span className="folio">{String(total).padStart(3, "0")} ENTRIES</span>
          </div>
          <NewSiteDialog />
        </div>

        {fetchErr ? (
          <FetchError message={fetchErr} />
        ) : projects.length === 0 ? (
          <EmptyState />
        ) : (
          <ProjectsTable projects={projects} />
        )}
      </section>
    </main>
  );
}

function TopBar() {
  return (
    <header className="flex items-center justify-between px-6 md:px-10 h-14 border-b border-[var(--ink-hair)] border-opacity-40 bg-[var(--paper-light)]">
      <div className="flex items-center gap-3">
        <Mark />
        <span className="caps">Studio · Site Generator</span>
        <span className="folio opacity-40">/ v0.1</span>
      </div>
      <div className="flex items-center gap-6">
        <span className="folio">{todayStamp()}</span>
      </div>
    </header>
  );
}

function Mark() {
  return (
    <svg width="18" height="18" viewBox="0 0 22 22" aria-hidden>
      <circle cx="11" cy="11" r="10.5" fill="none" stroke="var(--ink)" strokeWidth="1" />
      <path d="M4 11 H18 M11 4 V18" stroke="var(--ink)" strokeWidth="1" />
    </svg>
  );
}

function StatStrip({
  total,
  templates,
  lastEdited
}: {
  total: number;
  templates: number;
  lastEdited?: string;
}) {
  const cells = [
    { label: "Total Sites", value: String(total).padStart(2, "0"), hint: "in register" },
    { label: "Templates", value: "01", hint: `${templates} in use` },
    { label: "Last Edited", value: lastEdited ? relativeTime(lastEdited) : "—", hint: "most recent" },
    { label: "Engine", value: "HBS", hint: "Handlebars · static out" }
  ];
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 border border-[var(--ink-hair)] border-opacity-40">
      {cells.map((c, i) => (
        <div
          key={c.label}
          className={`p-5 ${
            i < cells.length - 1 ? "md:border-r border-[var(--ink-hair)] border-opacity-30" : ""
          } ${i < 2 ? "border-b md:border-b-0 border-[var(--ink-hair)] border-opacity-30" : ""}`}
        >
          <p className="caps mb-3">{c.label}</p>
          <p className="display text-3xl md:text-4xl" style={{ lineHeight: 1 }}>
            {c.value}
          </p>
          <p className="folio mt-2 opacity-70">{c.hint}</p>
        </div>
      ))}
    </div>
  );
}

function ProjectsTable({ projects }: { projects: ProjectRow[] }) {
  return (
    <div className="mt-4 border border-[var(--ink-hair)] border-opacity-40">
      <div className="grid grid-cols-12 gap-4 px-5 py-3 bg-[var(--paper-light)] border-b border-[var(--ink-hair)] border-opacity-30">
        <span className="col-span-1 caps">№</span>
        <span className="col-span-5 md:col-span-5 caps">Name</span>
        <span className="col-span-3 md:col-span-3 caps hidden md:inline">Template</span>
        <span className="col-span-2 caps hidden md:inline">Updated</span>
        <span className="col-span-1 caps text-right">Open</span>
      </div>
      <ol>
        {projects.map((p, i) => (
          <li
            key={p.id}
            className="relative border-b last:border-b-0 border-[var(--ink-hair)] border-opacity-25 rise group/row"
            style={{ animationDelay: `${40 + i * 30}ms` }}
          >
            <Link
              href={`/editor/${p.id}`}
              className="group grid grid-cols-12 gap-4 items-baseline px-5 py-4 transition-colors hover:bg-[var(--paper-light)]"
            >
              <span className="col-span-1 folio">{String(i + 1).padStart(2, "0")}</span>
              <span className="col-span-11 md:col-span-5">
                <span className="display text-xl md:text-2xl tracking-tight">{p.name}</span>
                <span
                  className="ml-3 font-mono text-[10px] opacity-60"
                  style={{ color: "var(--ink-muted)" }}
                >
                  /{p.slug}
                </span>
              </span>
              <span className="hidden md:inline col-span-3 caps" style={{ color: "var(--ink-muted)" }}>
                {p.template_id}
              </span>
              <span
                className="hidden md:inline col-span-2 folio"
                style={{ color: "var(--ink-muted)" }}
                title={new Date(p.updated_at).toLocaleString()}
              >
                {relativeTime(p.updated_at)}
              </span>
              <span
                className="hidden md:flex col-span-1 justify-end items-center caps transition-transform group-hover:translate-x-1"
                aria-hidden
              >
                Edit →
              </span>
            </Link>
            <div
              className="hidden md:block absolute top-1/2 -translate-y-1/2 right-[108px] opacity-0 group-hover/row:opacity-100 transition-opacity"
            >
              <DeleteProjectButton id={p.id} name={p.name} />
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

function EmptyState() {
  return (
    <div className="mt-4 border border-dashed border-[var(--ink-hair)] border-opacity-50 px-8 py-14 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
      <div>
        <p className="caps mb-2">Empty Register</p>
        <p className="display text-2xl md:text-3xl">No sites composed yet.</p>
        <p className="mt-2 text-sm max-w-md" style={{ color: "var(--ink-muted)" }}>
          Begin by naming a business — the first template, <em>Positively Clean</em>,
          is ready to fill.
        </p>
      </div>
      <NewSiteDialog />
    </div>
  );
}

function FetchError({ message }: { message: string }) {
  return (
    <div className="mt-4 p-6 border border-dashed border-[var(--ink-hair)]">
      <p className="caps mb-2" style={{ color: "var(--sienna)" }}>Database · Unreachable</p>
      <p className="display text-2xl mb-2">Could not load projects.</p>
      <p className="font-mono text-xs" style={{ color: "var(--ink-muted)" }}>{message}</p>
      <p className="mt-3 text-sm" style={{ color: "var(--ink-muted)" }}>
        Ensure the <code>projects</code> table exists. Run{" "}
        <code>supabase/migrations/0001_init.sql</code> in the Supabase SQL editor.
      </p>
    </div>
  );
}

function SetupScreen() {
  const steps = [
    { n: "01", t: "Create a Supabase project.", d: "Any free-tier project works." },
    { n: "02", t: "Copy .env.local.example → .env.local.", d: "Fill NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY. Optionally set SUPABASE_SERVICE_ROLE_KEY." },
    { n: "03", t: "Run supabase/migrations/0001_init.sql.", d: "Open the SQL editor in Supabase, paste and run." },
    { n: "04", t: "Create the storage bucket.", d: "Run the `insert into storage.buckets` statement at the bottom of the migration." },
    { n: "05", t: "Restart the dev server.", d: "npm run dev — then refresh this page." }
  ];
  return (
    <main className="min-h-screen">
      <TopBar />
      <section className="px-6 md:px-10 py-10 max-w-[900px] mx-auto w-full">
        <p className="caps mb-3">First Run · Setup</p>
        <h1 className="display text-3xl md:text-4xl mb-6">
          Connect Supabase to begin.
        </h1>
        <ol className="border border-[var(--ink-hair)] border-opacity-40 divide-y divide-[var(--ink-hair)] divide-opacity-30">
          {steps.map((s) => (
            <li key={s.n} className="grid grid-cols-12 gap-4 p-5">
              <span className="folio col-span-1">{s.n}</span>
              <div className="col-span-11">
                <p className="display text-lg" style={{ lineHeight: 1.2 }}>{s.t}</p>
                <p className="mt-1 text-sm" style={{ color: "var(--ink-muted)" }}>{s.d}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>
    </main>
  );
}
