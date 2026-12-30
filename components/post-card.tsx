import Link from "next/link";
import { Clip } from "@/components/clip";
import { EmptyBlank } from "@/components/empty-slot";
import type { Post } from "@/lib/posts";

export function PostCard({
  post,
  showClip = true,
}: {
  post: Post;
  showClip?: boolean;
}) {
  return (
    <article className="card rounded-xl! border border-base-300 bg-base-200">
      <div className="card-body gap-4">
        {showClip ? (
          <Clip media={post.media} poster={post.poster} alt={post.alt} emptyLabel="media" />
        ) : null}
        <p className="text-lg">
          {post.caption ? (
            <Link href={`/stuff/${post.slug}`}>{post.caption}</Link>
          ) : (
            <EmptyBlank label="Short caption goes here" />
          )}
        </p>
        <p className="text-muted">{post.date || <EmptyBlank label="date" />}</p>
        {post.tags.length > 0 ? (
          <ul className="flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <li key={tag}>
                <Link
                  href={`/stuff?tag=${encodeURIComponent(tag)}`}
                  className="badge badge-outline min-h-11 border-base-300 px-3"
                >
                  {tag}
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <EmptyBlank label="tags" />
        )}
      </div>
    </article>
  );
}
