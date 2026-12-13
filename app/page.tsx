export default function Home() {
  return (
    <>
      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-16 px-5 py-10 md:px-8 md:py-16">
        <section className="flex flex-col gap-8 md:flex-row md:items-end md:gap-12">
          <div className="relative mx-auto w-full max-w-xs shrink-0 md:mx-0">
            <div
              aria-hidden
              className="absolute top-8 -left-1 h-52 w-52 -rotate-12 rounded-[46%] bg-primary"
            />
            <div className="relative mt-2 ml-12 aspect-[3/4] rounded-[2rem] border-4 border-accent bg-base-200" />
            <h1 className="font-display relative -mt-8 ml-4 text-[56px] leading-[0.85] uppercase text-base-content md:text-[72px]">
              Kyle Jardine
            </h1>
          </div>

          <div className="flex flex-col items-start gap-6">
            <p className="max-w-md text-lg leading-relaxed">
              I make games and websites. Watch me figure it out.
            </p>
            <p className="max-w-md text-muted">
              A home for the things I&apos;m making, shared while I&apos;m
              making them.
            </p>
            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <a
                href="#work"
                className="btn btn-primary btn-lg w-full rounded-lg! border-accent sm:w-auto [--btn-border:var(--color-accent)]"
              >
                See what I&apos;m working on
              </a>
              <a
                href="#log"
                className="btn btn-outline btn-accent btn-lg w-full rounded-lg! sm:w-auto"
              >
                Read the log
              </a>
            </div>
          </div>
        </section>

        <section id="work" className="flex scroll-mt-8 flex-col gap-6">
          <h2 className="font-display text-[32px] leading-none uppercase md:text-[40px]">
            Show me the work
          </h2>
          <article className="card rounded-xl! border border-base-300 bg-base-200">
            <div className="card-body gap-4">
              <div className="flex flex-wrap gap-2">
                <span className="badge badge-secondary">wip</span>
                <span className="badge badge-outline border-base-300">game</span>
                <span className="badge badge-outline border-base-300">web</span>
              </div>
              <p className="text-lg">Nothing posted yet.</p>
              <p className="text-[13px] text-muted md:text-sm">
                The jar is empty on purpose. First piece lands here.
              </p>
            </div>
          </article>
        </section>

        <section id="log" className="flex scroll-mt-8 flex-col gap-6">
          <h2 className="font-display text-[32px] leading-none uppercase md:text-[40px]">
            The log
          </h2>
          <article className="card rounded-xl! border border-base-300 bg-base-200">
            <div className="card-body gap-3">
              <p className="text-lg">No entries yet.</p>
              <p className="text-[13px] text-muted md:text-sm">
                A post is a picture, a caption, a date, and a tag.
              </p>
            </div>
          </article>
        </section>
      </main>

      <footer className="px-5 py-10 text-center">
        <p className="font-sans text-[13px] tracking-[0.35em] text-quiet uppercase">
          Cave adsum
        </p>
      </footer>
    </>
  );
}
