import { PostCard } from "@/components/post-card";
import { SignupForm } from "@/components/signup-form";
import { TagFilter } from "@/components/tag-filter";
import { getPosts, tagList, type Post } from "@/lib/posts";

function Feed({ posts, active }: { posts: Post[]; active?: string }) {
  const visible = active ? posts.filter((post) => post.tags.includes(active)) : posts;

  return (
    <>
      <TagFilter tags={tagList(posts)} active={active} />
      {visible.length === 0 ? (
        <p className="text-lg">No stuff yet. The jar&apos;s still full.</p>
      ) : (
        <ul className="flex flex-col gap-6">
          {visible.map((post) => (
            <li key={post.slug}>
              <PostCard post={post} />
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

export default async function StuffPage({
  searchParams,
}: {
  searchParams: Promise<{ tag?: string | string[] }>;
}) {
  const posts = getPosts();
  const params = await searchParams;
  const raw = params.tag;
  const active = Array.isArray(raw) ? raw[0] : raw;

  return (
    <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-8 px-5 py-10 md:px-8 md:py-16">
      <h1 className="font-display text-[40px] leading-none uppercase md:text-[56px]">Stuff</h1>
      <p className="max-w-xl text-lg leading-relaxed">
        I go all in on what I make. This site is where I share things while they&apos;re still
        unfinished.
      </p>
      <Feed posts={posts} active={active || undefined} />
      <SignupForm variant="compact" />
    </main>
  );
}
