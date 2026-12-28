/** The name "Aria" (any spelling close to AYRA's) is never allowed for a marketplace agent. */
const BLOCKED_NAMES = ["aria", "ayra"];

export function agentNameProblem(name: string): string | null {
  const clean = name.trim();
  if (clean.length < 2) return "Please give your agent a name.";
  if (clean.length > 24) return "Please keep the name under 24 letters.";
  const flat = clean.toLowerCase().replace(/[^a-z]/g, "");
  if (BLOCKED_NAMES.some((b) => flat === b || flat.startsWith(b))) {
    return "This name is reserved. Please pick a different name.";
  }
  return null;
}
