function isPlainObject(v: unknown): v is Record<string, unknown> {
  return typeof v === "object" && v !== null && !Array.isArray(v);
}

// Deep-merge: arrays replace (not concat), objects merge recursively,
// scalars from `override` win. Empty strings from override are treated
// as "not set" so they fall back to the default.
export function mergeConfig<T>(base: T, override: unknown): T {
  if (!isPlainObject(override)) return base;
  if (!isPlainObject(base)) return override as T;

  const result: Record<string, unknown> = { ...base };
  for (const [key, overrideVal] of Object.entries(override)) {
    const baseVal = (base as Record<string, unknown>)[key];
    if (overrideVal === null || overrideVal === undefined) continue;
    if (typeof overrideVal === "string" && overrideVal.trim() === "") continue;
    if (Array.isArray(overrideVal)) {
      result[key] = overrideVal;
    } else if (isPlainObject(overrideVal)) {
      result[key] = mergeConfig(baseVal, overrideVal);
    } else {
      result[key] = overrideVal;
    }
  }
  return result as T;
}
