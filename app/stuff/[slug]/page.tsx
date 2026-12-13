import { notFound } from "next/navigation";
import Link from "next/link";
import { Clip } from "@/components/clip";
import { EmptyBlank } from "@/components/empty-slot";
import { SignupForm } from "@/components/signup-form";
import { getPost, getPosts } from "@/lib/posts";

export function generateStaticParams() {
  const posts = getPosts();
  if (posts.length === 0) return [{ slug: "__placeholder__" }];
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post?.caption) return {};
  return { title: { absolute: post.caption } };
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (slug === "__placeholder__") notFound();
  const post = getPost(slug);
  if (!post) notFound();

  return (
    <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-8 px-5 py-10 md:px-8 md:py-16">
      <p>
        <Link href="/stuff">Back to the stuff</Link>
      </p>
      <article className="flex flex-col gap-4">
        <Clip media={post.media} poster={post.poster} alt={post.alt} emptyLabel="media" />
        <h1 className="text-lg">
          {post.caption || <EmptyBlank label="Short caption goes here" />}
        </h1>
        <p className="text-muted">{post.date || <EmptyBlank label="date" />}</p>
        {post.tags.length > 0 ? (
          <ul className="flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <li key={tag} className="badge badge-outline min-h-11 border-base-300 px-3">
                {tag}
              </li>
            ))}
          </ul>
        ) : (
          <EmptyBlank label="tags" />
        )}
        {post.body ? (
          <div className="max-w-xl text-lg leading-relaxed whitespace-pre-wrap">{post.body}</div>
        ) : null}
      </article>
      <SignupForm variant="compact" />
    </main>
  );
}
