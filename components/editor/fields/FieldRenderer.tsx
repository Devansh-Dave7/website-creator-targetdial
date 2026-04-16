"use client";
import type { FieldDef } from "@/lib/templates/positively-clean/schema";
import { TextField } from "./TextField";
import { ColorField } from "./ColorField";
import { ImageField } from "./ImageField";
import { IconField } from "./IconField";
import { RepeaterField } from "./RepeaterField";

export function FieldRenderer({
  field,
  prefix,
  projectId
}: {
  field: FieldDef;
  prefix?: string;
  projectId: string;
}) {
  const fullPath = prefix ? `${prefix}.${field.path}` : field.path;

  switch (field.kind) {
    case "text":
      return (
        <TextField
          path={fullPath}
          label={field.label}
          placeholder={field.placeholder}
          multiline={field.multiline}
        />
      );
    case "color":
      return <ColorField path={fullPath} label={field.label} />;
    case "image":
      return <ImageField path={fullPath} label={field.label} projectId={projectId} />;
    case "icon":
      return <IconField path={fullPath} label={field.label} />;
    case "repeater":
      return <RepeaterField field={field} prefix={prefix} projectId={projectId} />;
  }
}
