type Pointer = { url: string };

const files = import.meta.glob<Pointer>("../assets/avatars/*.asset.json", {
  eager: true,
  import: "default",
});

const byId: Record<string, string> = {};
for (const [path, pointer] of Object.entries(files)) {
  const id = path.split("/").pop()?.replace(".webp.asset.json", "");
  if (id) byId[id] = pointer.url;
}

export function avatarUrl(id: string): string {
  return byId[id] ?? "";
}
