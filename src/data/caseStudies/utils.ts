export function sortGlobImages(
  modules: Record<string, { default: string }>
): string[] {
  return Object.entries(modules)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([, mod]) => mod.default);
}
