import Link from "next/link";
import TagChip from "./TagChip";

type Item = { slug: string; name: string; count: number };

export default function TagCloud({ items }: { items: Item[] }) {
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((t) => (
        <Link key={t.slug} href={`/tags/${t.slug}`} className="group">
          <TagChip>
            {t.name}
            <span className="ml-1 text-[11px] text-gray-500 group-hover:opacity-80">
              {t.count}
            </span>
          </TagChip>
        </Link>
      ))}
    </div>
  );
}
