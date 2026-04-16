import fs from "node:fs/promises";
import path from "node:path";
import { notFound } from "next/navigation";
import { supabaseServer } from "@/lib/supabase";
import type { ProjectRow } from "@/lib/types";
import { renderSymbolDefs } from "@/lib/templates/positively-clean/icons";
import { EditorClient } from "@/components/editor/EditorClient";

export const dynamic = "force-dynamic";

async function fetchProject(id: string): Promise<ProjectRow | null> {
  const db = supabaseServer();
  const { data, error } = await db.from("projects").select("*").eq("id", id).maybeSingle();
  if (error) throw error;
  return (data as ProjectRow | null) ?? null;
}

async function loadTemplateFiles(templateId: string) {
  const dir = path.join(process.cwd(), "lib", "templates", templateId);
  const [templateSource, css, js] = await Promise.all([
    fs.readFile(path.join(dir, "template.hbs"), "utf8"),
    fs.readFile(path.join(dir, "styles.css"), "utf8"),
    fs.readFile(path.join(dir, "script.js"), "utf8")
  ]);
  return { templateSource, css, js };
}

export default async function EditorPage({
  params
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const project = await fetchProject(id);
  if (!project) notFound();

  const { templateSource, css, js } = await loadTemplateFiles(project.template_id);
  const symbolDefs = renderSymbolDefs();

  return (
    <EditorClient
      projectId={project.id}
      projectName={project.name}
      initialConfig={project.config ?? {}}
      templateSource={templateSource}
      css={css}
      js={js}
      symbolDefs={symbolDefs}
    />
  );
}
