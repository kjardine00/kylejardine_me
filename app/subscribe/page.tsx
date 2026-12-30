import { SignupForm } from "@/components/signup-form";

export default async function SubscribePage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string | string[] }>;
}) {
  const params = await searchParams;
  const raw = params.status;
  const status = Array.isArray(raw) ? raw[0] : raw;

  return (
    <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-8 px-5 py-10 md:px-8 md:py-16">
      {status === "ok" ? (
        <p className="text-lg">You&apos;re in. Check your inbox to confirm.</p>
      ) : status === "error" ? (
        <p className="text-lg">That didn&apos;t work. Try again?</p>
      ) : (
        <SignupForm variant="full" />
      )}
    </main>
  );
}
