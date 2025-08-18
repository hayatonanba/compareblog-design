import { Post, PostSchema, Tag, TagSchema } from "@/types/content";

const tagsRaw: Tag[] = [
  { id: "t1", name: "Next.js", slug: "nextjs" },
  { id: "t2", name: "React", slug: "react" },
  { id: "t3", name: "Zustand", slug: "zustand" },
  { id: "t4", name: "Tailwind", slug: "tailwind" },
];

const postsRaw: Post[] = [
  {
    id: "p1",
    title: "タグ付きブログの設計とFSD入門",
    slug: "fsd-tagged-blog-intro",
    excerpt: "Feature-Sliced Designを使ってタグ機能つきブログを作る最小構成。",
    content:
      "本文。FSDの層（app/features/entities/shared）とNext.js App Routerの相性について…",
    publishedAt: "2025-08-01T09:00:00.000Z",
    tagSlugs: ["nextjs", "react"],
  },
  {
    id: "p2",
    title: "Zustandはどこまで使う？ダークモードだけで十分説",
    slug: "zustand-just-for-theme",
    excerpt: "グローバルステートは可能な限り最小に。テーマ切替に絞ると幸せになれる話。",
    content:
      "本文。RSC時代の状態管理の基本戦略。URLクエリとサーバキャッシュを活用し…",
    publishedAt: "2025-08-05T05:00:00.000Z",
    tagSlugs: ["zustand", "react"],
  },
  {
    id: "p3",
    title: "Tailwindで作る読みやすい記事カード",
    slug: "tailwind-readable-card",
    excerpt: "Card/Chipなどのshared UIを育てるコツとStorybook運用。",
    content:
      "本文。Typographyスケール、コントラスト、余白、フォーカス可視化など…",
    publishedAt: "2025-08-10T11:30:00.000Z",
    tagSlugs: ["tailwind"],
  },
];

export const tags = tagsRaw.map((t) => TagSchema.parse(t));
export const posts = postsRaw.map((p) => PostSchema.parse(p));
