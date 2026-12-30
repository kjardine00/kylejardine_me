import Link from "next/link";
import { EmptySlot } from "@/components/empty-slot";

export default function NotFound() {
  return (
    <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col items-start gap-8 px-5 py-10 md:px-8 md:py-16">
      <h1 className="font-headline text-[2.5rem] leading-none md:text-[3.5rem]">
        Nothing here. Daisy ate it.
      </h1>
      <EmptySlot label="Daisy the dog" className="max-w-xs" />
      <Link
        href="/"
        className="btn btn-primary btn-lg rounded-lg! border-accent [--btn-border:var(--color-accent)]"
      >
        Take me home
      </Link>
    </main>
  );
}
