// Pure functions: no Next.js or DB imports, so they can move to a separate backend later.
export const AXES = ["sweet", "fresh", "woody", "floral", "warm", "strength", "formal", "night"] as const;
export type Axis = (typeof AXES)[number];
export type Profile = Record<Axis, number>; // each 0-5

export function matchPercent(user: Profile, item: Partial<Profile>, weights: Partial<Profile> = {}): number {
  let diff = 0, max = 0;
  for (const k of AXES) {
    const w = weights[k] ?? 1;
    diff += w * Math.abs(user[k] - (item[k] ?? 2.5));
    max += w * 5;
  }
  return Math.round((1 - diff / max) * 100);
}

export function rank<T extends { profile: Partial<Profile> }>(user: Profile, items: T[], limit = 5) {
  return items
    .map((item) => ({ item, match: matchPercent(user, item.profile) }))
    .sort((a, b) => b.match - a.match)
    .slice(0, limit);
}
