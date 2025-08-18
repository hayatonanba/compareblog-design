import { listPosts } from "@/server/queries/posts";
import PostCard from "@/entities/post/ui/PostCard";

export default async function TagPage({ params }: { params: { slug: string } }) {
  const items = await listPosts({ tag: params.slug });
  return (
    <div>
      <h1 className="text-xl font-semibold mb-5">タグ: {params.slug}</h1>
      <div className="grid gap-5">
        {items.map((p) => (
          <PostCard key={p.id} post={p} />
        ))}
      </div>
    </div>
  );
}
