// Client-safe renderer: no fs, no path. Everything needed comes in as strings.
import Handlebars from "handlebars";
import { mergeConfig } from "./merge";

export type ClientRenderInputs = {
  templateSource: string;
  css: string;
  js: string;
  symbolDefs: string;
  defaults: unknown;
};

export function createClientRenderer(inputs: ClientRenderInputs) {
  const compiled = Handlebars.compile(inputs.templateSource, { noEscape: false });

  return function render(config: unknown): string {
    const merged = mergeConfig(inputs.defaults, config);
    const html = compiled({
      ...(merged as Record<string, unknown>),
      symbolDefs: inputs.symbolDefs
    });
    // Inline styles + script so iframe srcDoc has everything.
    return html
      .replace(
        /<link\s+rel="stylesheet"\s+href="\.\/styles\.css"\s*\/>/,
        `<style>${inputs.css}</style>`
      )
      .replace(
        /<script\s+src="\.\/script\.js"\s+defer\s*><\/script>/,
        `<script>${inputs.js}</script>`
      );
  };
}
