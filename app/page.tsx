import { Clip } from "@/components/clip";
import { EmptyBlank, EmptySlot } from "@/components/empty-slot";
import { PostCard } from "@/components/post-card";
import { ProjectSlots } from "@/components/project-slots";
import { getPosts } from "@/lib/posts";
import Link from "next/link";

export default function Home() {
  const posts = getPosts();
  const latest = posts[0];

  return (
    <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-16 px-5 py-10 md:px-8 md:py-16">
      <section className="flex flex-col gap-8 md:flex-row md:items-end md:gap-12">
        <div className="relative mx-auto w-full max-w-xs shrink-0 md:mx-0">
          <div
            aria-hidden
            className="absolute top-8 -left-1 h-52 w-52 -rotate-12 rounded-[46%] bg-primary"
          />
          <div className="relative mt-2 ml-12 flex aspect-[3/4] items-center rounded-[2rem] border-4 border-accent bg-base-200 p-4">
            <EmptySlot label="Portrait" className="w-full" />
          </div>
          <h1 className="font-display relative -mt-8 ml-4 text-[56px] leading-[0.85] text-base-content uppercase md:text-[72px]">
            Kyle Jardine
          </h1>
          <div className="mt-4 max-w-40">
            <EmptySlot label="Water bearer with a jar" className="px-3 py-3" />
          </div>
        </div>

        <div className="flex flex-col items-start gap-6">
          <p className="max-w-md text-lg leading-relaxed">
            I make games and websites. Watch me figure it out.
          </p>
          <p className="max-w-md text-muted">
            I&apos;m Kyle Jardine, a web developer and indie game maker.
          </p>
          <a
            href="#stuff"
            className="btn btn-primary btn-lg w-full rounded-lg! border-accent sm:w-auto [--btn-border:var(--color-accent)]"
          >
            See what I&apos;m working on
          </a>
        </div>
      </section>

      <figure className="flex max-w-xl flex-col gap-3">
        {latest ? (
          <Clip media={latest.media} poster={latest.poster} alt={latest.alt} emptyLabel="latest clip" />
        ) : (
          <EmptySlot label="latest clip" />
        )}
        <figcaption className="text-muted">
          {latest?.caption ? (
            <Link href={`/stuff/${latest.slug}`}>{latest.caption}</Link>
          ) : (
            <EmptyBlank label="caption of the latest post" />
          )}
          {" · "}
          {latest?.date ? latest.date : <EmptyBlank label="date" />}
        </figcaption>
      </figure>

      <section aria-labelledby="what-im-up-to" className="flex flex-col gap-4">
        <h2
          id="what-im-up-to"
          className="font-display text-[32px] leading-none uppercase md:text-[40px]"
        >
          what I&apos;m up to
        </h2>
        <p className="max-w-xl text-lg leading-relaxed">
          I&apos;m making{" "}
          <EmptyBlank label={'game name or "something I\'m not ready to name yet"'} />, and I
          build websites for{" "}
          <EmptyBlank label="who: clients, a day job, friends, all of the above" />.
        </p>
      </section>

      <section id="stuff" className="flex scroll-mt-8 flex-col gap-6">
        <h2 className="font-display text-[32px] leading-none uppercase md:text-[40px]">
          Latest stuff
        </h2>
        {latest ? (
          <PostCard post={latest} showClip={false} />
        ) : (
          <p className="text-lg">No stuff yet. The jar&apos;s still full.</p>
        )}
      </section>

      <section id="projects" className="flex scroll-mt-8 flex-col gap-6">
        <h2 className="font-display text-[32px] leading-none uppercase md:text-[40px]">
          Projects
        </h2>
        <ProjectSlots headingLevel="h3" />
      </section>
    </main>
  );
}
