import { Suspense } from "react";
import lines from "@/content/signoff.json";
import { EmptySlot } from "@/components/empty-slot";
import { SignOff } from "@/components/sign-off";
import { SignupForm } from "@/components/signup-form";

export function SiteFooter() {
  return (
    <footer className="mx-auto flex w-full max-w-5xl flex-col gap-8 px-5 py-10 md:px-8">
      <EmptySlot label="social links" />
      <SignupForm variant="compact" />
      <div className="flex items-start gap-4">
        <EmptySlot label="Candle skull" className="w-28 shrink-0 px-3 py-3" />
        <Suspense
          fallback={
            <p className="min-h-16 max-w-md text-[0.8125rem] leading-relaxed tracking-[0.14em] text-quiet">
              Cave adsum. Beware, I am here, {lines[0]}
            </p>
          }
        >
          <SignOff lines={lines} />
        </Suspense>
      </div>
    </footer>
  );
}
