"use client";

import { useState, type FormEvent } from "react";
import { EmptyBlank } from "@/components/empty-slot";

type Status = "idle" | "ok" | "error";

export function SignupForm({ variant }: { variant: "compact" | "full" }) {
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    try {
      const response = await fetch("/subscribe/submit", {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });
      const payload = (await response.json()) as { status?: string };
      setStatus(payload.status === "ok" ? "ok" : "error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "ok") {
    return <p className="text-lg">You&apos;re in. Check your inbox to confirm.</p>;
  }

  if (status === "error") {
    return <p className="text-lg">That didn&apos;t work. Try again?</p>;
  }

  return (
    <form action="/subscribe/submit" method="post" onSubmit={onSubmit} className="flex max-w-xl flex-col gap-4">
      {variant === "full" ? (
        <>
          <h1 className="font-subhead text-[2.5rem] leading-none md:text-[3.5rem]">Get the stuff</h1>
          <p className="text-lg leading-relaxed">
            Now and then, I&apos;ll send what I&apos;m working on. No spam. Unsubscribe any time.
          </p>
        </>
      ) : null}
      <div className={variant === "compact" ? "flex flex-col gap-3 sm:flex-row" : "flex flex-col gap-3"}>
        <input
          className="min-h-11 w-full rounded-lg border-2 border-accent bg-base-200 px-3 text-base text-base-content placeholder:text-muted"
          type="email"
          name="email"
          required
          placeholder="you@example.com"
          aria-label="you@example.com"
          autoComplete="email"
        />
        <input
          className="absolute -left-[9999px] h-px w-px"
          type="text"
          name="company"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
        />
        <button
          className="btn btn-primary min-h-11 rounded-lg! border-accent [--btn-border:var(--color-accent)]"
          type="submit"
        >
          Sign me up
        </button>
      </div>
      {variant === "full" ? (
        <p className="text-[0.8125rem] leading-relaxed text-muted">
          I only use your email to send the stuff.{" "}
          <EmptyBlank label="link to a short privacy note" />
        </p>
      ) : null}
    </form>
  );
}
