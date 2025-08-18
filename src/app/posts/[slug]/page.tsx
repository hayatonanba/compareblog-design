import { getPostBySlug } from "@/server/queries/posts";
import { notFound } from "next/navigation";
import { formatDate } from "@/shared/lib/formatDate";
import Link from "next/link";
import TagChip from "@/entities/tag/ui/TagChip";

export default async function PostPage({ params }: { params: { slug: string } }) {
  const post = await getPostBySlug(params.slug);
  if (!post) return notFound();

  return (
    <article className="prose dark:prose-invert max-w-none">
      <h1 className="!mb-2">{post.title}</h1>
      <p className="text-sm text-gray-500">{formatDate(post.publishedAt)}</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {post.tagSlugs.map((s) => (
          <Link key={s} href={`/tags/${s}`}>
            <TagChip>{s}</TagChip>
          </Link>
        ))}
      </div>
      <hr className="my-6" />
      <p>{post.content}</p>
    </article>
  );
}
