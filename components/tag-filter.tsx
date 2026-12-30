import Link from "next/link";

export function TagFilter({ tags, active }: { tags: string[]; active?: string }) {
  return (
    <nav aria-label="Filter by tag" className="flex flex-col gap-3">
      <p className="text-sm text-muted">Filter by tag</p>
      <ul className="flex flex-wrap gap-2">
        {tags.map((tag) => {
          const selected = tag === active;
          return (
            <li key={tag}>
              <Link
                href={selected ? "/stuff" : `/stuff?tag=${encodeURIComponent(tag)}`}
                aria-current={selected ? "page" : undefined}
                className={`badge min-h-11 rounded-lg border-2 px-3 ${
                  selected ? "badge-secondary border-accent" : "badge-outline border-base-300"
                }`}
              >
                {tag}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
