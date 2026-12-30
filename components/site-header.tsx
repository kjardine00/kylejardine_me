"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

export function SiteHeader() {
  const pathname = usePathname();

  if (pathname === "/") {
    return (
      <header className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 overflow-x-clip px-5 py-6 md:px-10 md:py-8">
        <Link href="/" aria-label="Kyle Jardine" className="inline-flex">
          <Image
            src="/KJ_LOGO_ Cream.svg"
            alt="Kyle Jardine"
            width={56}
            height={60}
            className="h-12 w-auto md:h-14"
            unoptimized
            priority
          />
        </Link>
        <nav>
          <Link href="/projects" className="text-sm text-base-content md:text-base">
            Projects
          </Link>
        </nav>
      </header>
    );
  }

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
