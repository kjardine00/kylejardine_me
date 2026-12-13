import { EmptyBlank, EmptySlot } from "@/components/empty-slot";

function ProjectCard({
  title,
  headingLevel,
}: {
  title: string;
  headingLevel: "h2" | "h3";
}) {
  const Heading = headingLevel;

  return (
    <article className="card rounded-xl! border border-base-300 bg-base-200">
      <div className="card-body gap-4">
        <Heading className="font-display text-[28px] leading-none uppercase md:text-[32px]">
          {title}
        </Heading>
        <EmptySlot label="Project name" />
        <p>
          Status: <EmptyBlank label="idea / in progress / released" />
        </p>
        <p>
          One line: <EmptyBlank label="what it is" />
        </p>
        <p>
          Links: <EmptyBlank label="store page, repo, live site" />
        </p>
        <p>Media:</p>
        <EmptySlot label="clip or screenshot" />
      </div>
    </article>
  );
}

export function ProjectSlots({ headingLevel }: { headingLevel: "h2" | "h3" }) {
  return (
    <div className="flex flex-col gap-6">
      <ProjectCard title="The game" headingLevel={headingLevel} />
      <ProjectCard title="Web work" headingLevel={headingLevel} />
    </div>
  );
}
