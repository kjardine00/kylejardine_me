import { ProjectSlots } from "@/components/project-slots";

export default function ProjectsPage() {
  return (
    <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-8 px-5 py-10 md:px-8 md:py-16">
      <h1 className="font-display text-[40px] leading-none uppercase md:text-[56px]">Projects</h1>
      <ProjectSlots headingLevel="h2" />
    </main>
  );
}
