"use client";
import { useRouter, usePathname, useSearchParams } from "next/navigation";

export default function TagFilter({ allTags }: { allTags: { slug: string; name: string }[] }) {
  const router = useRouter();
  const pathname = usePathname();
  const sp = useSearchParams();
  const current = sp.get("tag") ?? "";

  return (
    <select
      className="rounded-xl border px-3 py-2 bg-white dark:bg-gray-900"
      value={current}
      onChange={(e) => {
        const v = e.target.value;
        const next = new URLSearchParams(sp.toString());
        if (v) next.set("tag", v);
        else next.delete("tag");
        router.push(`${pathname}?${next.toString()}`);
      }}
    >
      <option value="">すべてのタグ</option>
      {allTags.map((t) => (
        <option key={t.slug} value={t.slug}>
          {t.name}
        </option>
      ))}
    </select>
  );
}
