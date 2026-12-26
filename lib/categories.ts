export function categoryKey(value?: string | null): string {
  const v = (value || "").toLowerCase().replace(/[^\p{L}\p{M}\p{N}]+/gu, "");
  if (v.includes("logo")) return "logo";
  if (v.includes("cover")) return "cover";
  if (v.includes("letterhead")) return "letterhead";
  if (v.includes("visitingcard") || v.includes("businesscard")) return "visitingcard";
  return v.replace(/design/g, "") || "other";
}

// Logo Design সবসময় প্রথমে, তারপর Cover Design, তারপর বাকিগুলো
export function categoryRank(key: string): number {
  return key === "logo" ? 0 : key === "cover" ? 1 : 2;
}

export function buildCategories(names: string[]) {
  const map = new Map<string, string>([
    ["logo", "Logo Design"],
    ["cover", "Cover Design"],
    ["socialmediapost", "Social Media Post Design"],
    ["visitingcard", "Business Card Design"],
    ["letterhead", "Letterhead Design"],
  ]);
  for (const name of names) {
    const key = categoryKey(name);
    if (name?.trim() && !map.has(key)) map.set(key, name.trim());
  }
  return Array.from(map, ([key, label]) => ({ key, label }));
}
