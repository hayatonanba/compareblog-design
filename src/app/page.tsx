import { listPosts } from "@/server/queries/posts";
import { listTags, listTagsWithCounts } from "@/server/queries/tags";
import PostCard from "@/entities/post/ui/PostCard";
import TagCloud from "@/entities/tag/ui/TagCloud";
import TagFilter from "@/features/tag-filter/ui/TagFilter";

export default async function Page({
  searchParams,
}: {
  searchParams?: { q?: string; tag?: string };
}) {
  const [items, cloud, allTags] = await Promise.all([
    listPosts({ q: searchParams?.q, tag: searchParams?.tag }),
    listTagsWithCounts(),
    listTags(),
  ]);

  return (
    <div className="space-y-8">
      <section className="flex items-center justify-between gap-4">
        <h2 className="text-xl font-semibold">最新記事</h2>
        <TagFilter allTags={allTags} />
      </section>

      <div className="grid gap-5">
        {items.map((p) => (
          <PostCard key={p.id} post={p} />
        ))}
      </div>

      <section className="pt-4">
        <h2 className="mb-3 text-lg font-semibold">人気タグ</h2>
        <TagCloud items={cloud} />
      </section>
    </div>
  );
}
