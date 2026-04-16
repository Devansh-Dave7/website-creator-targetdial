export type TemplateId = "positively-clean";

export type ProjectRow = {
  id: string;
  name: string;
  slug: string;
  template_id: TemplateId;
  config: Record<string, unknown>;
  created_at: string;
  updated_at: string;
};

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 48) || "untitled";
}
