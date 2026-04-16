import fs from "node:fs/promises";
import path from "node:path";
import Handlebars from "handlebars";
import { POSITIVELY_CLEAN_DEFAULTS } from "./templates/positively-clean/defaults";
import { renderSymbolDefs } from "./templates/positively-clean/icons";
import { mergeConfig } from "./merge";
import type { TemplateId } from "./types";

export { mergeConfig };

type TemplateAssets = {
  html: string;
  css: string;
  js: string;
};

const templateCache = new Map<TemplateId, TemplateAssets>();
const compiledCache = new Map<TemplateId, HandlebarsTemplateDelegate>();

async function loadTemplateFiles(id: TemplateId): Promise<TemplateAssets> {
  const cached = templateCache.get(id);
  if (cached) return cached;

  const dir = path.join(process.cwd(), "lib", "templates", id);
  const [html, css, js] = await Promise.all([
    fs.readFile(path.join(dir, "template.hbs"), "utf8"),
    fs.readFile(path.join(dir, "styles.css"), "utf8"),
    fs.readFile(path.join(dir, "script.js"), "utf8")
  ]);

  const assets = { html, css, js };
  templateCache.set(id, assets);
  return assets;
}

function compile(id: TemplateId, source: string): HandlebarsTemplateDelegate {
  const cached = compiledCache.get(id);
  if (cached) return cached;
  const compiled = Handlebars.compile(source, { noEscape: false });
  compiledCache.set(id, compiled);
  return compiled;
}

function getDefaults(id: TemplateId): Record<string, unknown> {
  switch (id) {
    case "positively-clean":
      return POSITIVELY_CLEAN_DEFAULTS as unknown as Record<string, unknown>;
  }
}

export type RenderOptions = {
  /** If true, CSS/JS are inlined into the HTML — useful for iframe preview or single-file export. */
  inline?: boolean;
  /** If set, replaces the default relative asset paths in the output HTML. */
  assetBase?: string;
};

export type RenderOutput = {
  html: string;
  css: string;
  js: string;
};

export async function renderTemplate(
  templateId: TemplateId,
  projectConfig: unknown,
  options: RenderOptions = {}
): Promise<RenderOutput> {
  const { html: source, css, js } = await loadTemplateFiles(templateId);
  const merged = mergeConfig(getDefaults(templateId), projectConfig);
  const template = compile(templateId, source);

  const rendered = template({
    ...merged,
    symbolDefs: renderSymbolDefs()
  });

  let finalHtml = rendered;

  if (options.inline) {
    finalHtml = finalHtml
      .replace(
        /<link\s+rel="stylesheet"\s+href="\.\/styles\.css"\s*\/>/,
        `<style>${css}</style>`
      )
      .replace(
        /<script\s+src="\.\/script\.js"\s+defer\s*><\/script>/,
        `<script>${js}</script>`
      );
  } else if (options.assetBase) {
    const base = options.assetBase.replace(/\/+$/, "");
    finalHtml = finalHtml
      .replace('href="./styles.css"', `href="${base}/styles.css"`)
      .replace('src="./script.js"', `src="${base}/script.js"`);
  }

  return { html: finalHtml, css, js };
}
