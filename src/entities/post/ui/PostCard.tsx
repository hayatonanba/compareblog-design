import Link from "next/link";
import { Post } from "@/types/content";
import { formatDate } from "@/shared/lib/formatDate";
import TagChip from "@/entities/tag/ui/TagChip";

export default function PostCard({ post }: { post: Post }) {
  return (
    <article className="rounded-2xl border p-5 hover:shadow-sm transition">
      <h3 className="text-lg font-semibold">
        <Link href={`/posts/${post.slug}`}>{post.title}</Link>
      </h3>
      <p className="mt-1 text-sm text-gray-500">{formatDate(post.publishedAt)}</p>
      <p className="mt-3 text-gray-700 dark:text-gray-300">{post.excerpt}</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {post.tagSlugs.map((s) => (
          <Link key={s} href={`/tags/${s}`}>
            <TagChip>{s}</TagChip>
          </Link>
        ))}
      </div>
    </article>
  );
}
