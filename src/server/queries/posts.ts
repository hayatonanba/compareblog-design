import { Post } from "@/types/content";
import { posts } from "../mock/data";

export async function listPosts(params?: { q?: string; tag?: string;  }) {
  let data = [...posts].sort( //shallow copyしてからソートする
    (a, b) => +new Date(b.publishedAt) - +new Date(a.publishedAt)
  );
  if (params?.q) {
    const q = params.q.toLowerCase();
    data = data.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.excerpt.toLowerCase().includes(q) ||
        p.content.toLowerCase().includes(q)
    );
  }
  if (params?.tag) {
    data = data.filter((p) => p.tagSlugs.includes(params.tag!));
  }
  return data;
}

export async function getPostBySlug(slug: string): Promise<Post | undefined> { //存在しなかった時エラーハンドリングではなくundefinedを返すなぜ？
  return posts.find((p) => p.slug === slug);
}
