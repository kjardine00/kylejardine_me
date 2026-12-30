import { Clip } from "@/components/clip";
import { EmptyBlank, EmptySlot } from "@/components/empty-slot";
import { PostCard } from "@/components/post-card";
import { ProjectSlots } from "@/components/project-slots";
import { getPosts } from "@/lib/posts";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  const posts = getPosts();
  const latest = posts[0];

  return (
    <main className="flex w-full flex-1 flex-col">
      <section className="mx-auto flex w-full max-w-5xl flex-col gap-8 overflow-x-visible px-5 pt-4 pb-16 md:flex-row md:items-center md:justify-center md:gap-8 md:px-10 md:pt-6 md:pb-24">
        <div className="flex w-full min-w-0 max-w-xl flex-col items-start gap-2">
          <div className="relative inline-block max-w-full">
            <Image
              src="/AquariusLogo.svg"
              alt=""
              width={648}
              height={648}
              aria-hidden
              unoptimized
              className="pointer-events-none absolute top-[-196%] right-[-18%] left-auto h-auto w-[66%] max-w-none rotate-[-12deg] opacity-[0.36] brightness-0 invert"
            />
            <h1 className="font-headline relative text-[2.5rem] leading-[0.82] text-base-content sm:text-[3.5rem] md:whitespace-nowrap md:text-[5.25rem] lg:text-[6.25rem]">
              Kyle Jardine
            </h1>
          </div>
          <p className="w-full max-w-md text-base leading-snug">
            I make games and websites. Watch me figure it out.
          </p>
          <p className="w-full max-w-md text-sm leading-snug text-muted">
            I&apos;m Kyle Jardine, a web developer and indie game maker.
          </p>
          <a
            href="#stuff"
            className="btn btn-primary btn-lg mt-1 w-full rounded-lg! border-0 sm:w-auto [--btn-border:transparent]"
          >
            See what I&apos;m working on
          </a>
        </div>

        <div className="relative mx-auto w-full max-w-[17rem] shrink-0 sm:max-w-[19rem] md:mx-0 md:max-w-[24rem]">
          <div
            aria-hidden
            className="absolute top-1/2 -left-16 h-48 w-48 -translate-y-1/2 rounded-full bg-primary md:-left-24 md:h-72 md:w-72"
          />
          <Image
            src="/PortraitSelfPhoto1.png"
            alt="Kyle Jardine"
            width={1416}
            height={1808}
            className="relative h-auto w-full"
            sizes="(max-width: 640px) 17rem, (max-width: 768px) 19rem, 24rem"
            preload
          />
        </div>
      </section>

      <div className="mx-auto flex w-full max-w-5xl flex-col gap-16 px-5 pb-10 md:px-8 md:pb-16">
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
            className="font-subhead text-[2rem] leading-none md:text-[2.5rem]"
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
          <h2 className="font-subhead text-[2rem] leading-none md:text-[2.5rem]">
            Latest stuff
          </h2>
          {latest ? (
            <PostCard post={latest} showClip={false} />
          ) : (
            <p className="text-lg">No stuff yet. The jar&apos;s still full.</p>
          )}
        </section>

        <section id="projects" className="flex scroll-mt-8 flex-col gap-6">
          <h2 className="font-subhead text-[2rem] leading-none md:text-[2.5rem]">
            Projects
          </h2>
          <ProjectSlots headingLevel="h3" />
        </section>
      </div>
    </main>
  );
}
