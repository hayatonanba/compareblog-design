import { posts, tags } from "@/server/mock/data";

export async function listTags() {
  return tags;
}

export async function listTagsWithCounts() {
  const counts = new Map<string, number>();
  for (const p of posts) for (const t of p.tagSlugs)
    counts.set(t, (counts.get(t) ?? 0) + 1);

  return tags
    .map((t) => ({ ...t, count: counts.get(t.slug) ?? 0 }))
    .sort((a, b) => b.count - a.count);
}

// 上記はタグに入力回数をカウントしているのでいいね数頭の機能を孕むようなサイトを作成する際にも有効