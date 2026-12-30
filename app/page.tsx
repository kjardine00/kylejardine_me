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
      <section className="mx-auto flex w-full max-w-6xl flex-col gap-10 overflow-x-clip px-5 pb-16 md:flex-row md:items-center md:justify-between md:gap-12 md:px-10 md:pb-24">
        <div className="flex w-full min-w-0 max-w-2xl flex-col items-start gap-5">
          <div className="relative w-full">
            <Image
              src="/AquariusLogo.svg"
              alt=""
              width={648}
              height={648}
              aria-hidden
              unoptimized
              className="pointer-events-none absolute top-1/2 left-[-0.4rem] h-[165%] w-auto -translate-y-1/2 opacity-[0.18] brightness-0 invert md:left-[-0.8rem]"
            />
            <h1 className="font-headline relative w-full text-[40px] leading-[0.82] text-base-content sm:text-[56px] md:whitespace-nowrap md:text-[88px] lg:text-[104px]">
              Kyle Jardine
            </h1>
          </div>
          <p className="w-full max-w-md text-lg leading-relaxed">
            I make games and websites. Watch me figure it out.
          </p>
          <p className="w-full max-w-md text-muted">
            I&apos;m Kyle Jardine, a web developer and indie game maker.
          </p>
          <a
            href="#stuff"
            className="btn btn-primary btn-lg w-full rounded-lg! border-accent sm:w-auto [--btn-border:var(--color-accent)]"
          >
            See what I&apos;m working on
          </a>
        </div>

        <div className="relative mx-auto w-full max-w-[16rem] shrink-0 sm:max-w-xs md:mx-0 md:max-w-sm">
          <div
            aria-hidden
            className="absolute top-10 -left-8 h-48 w-48 rounded-full bg-primary md:top-12 md:-left-12 md:h-64 md:w-64"
          />
          <div className="relative overflow-hidden rounded-[1.15rem] border-[5px] border-accent">
            <Image
              src="/PortraitSelfPhoto.jpg"
              alt="Kyle Jardine"
              width={4000}
              height={6000}
              className="relative h-auto w-full"
              sizes="(max-width: 640px) 16rem, (max-width: 768px) 20rem, 24rem"
              preload
            />
          </div>
          <div className="relative mt-4 max-w-40">
            <EmptySlot label="Water bearer with a jar" className="px-3 py-3" />
          </div>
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
            className="font-subhead text-[32px] leading-none md:text-[40px]"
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
          <h2 className="font-subhead text-[32px] leading-none md:text-[40px]">
            Latest stuff
          </h2>
          {latest ? (
            <PostCard post={latest} showClip={false} />
          ) : (
            <p className="text-lg">No stuff yet. The jar&apos;s still full.</p>
          )}
        </section>

        <section id="projects" className="flex scroll-mt-8 flex-col gap-6">
          <h2 className="font-subhead text-[32px] leading-none md:text-[40px]">
            Projects
          </h2>
          <ProjectSlots headingLevel="h3" />
        </section>
      </div>
    </main>
  );
}
