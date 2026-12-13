import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="mx-auto flex w-full max-w-5xl items-center justify-between gap-4 px-5 py-5 md:px-8">
      <Link href="/" className="font-semibold">
        Kyle Jardine
      </Link>
      <nav className="flex gap-5">
        <Link href="/stuff">Stuff</Link>
        <Link href="/projects">Projects</Link>
      </nav>
    </header>
  );
}
