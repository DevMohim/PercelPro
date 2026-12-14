import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Home",
};

export default function Home() {
  return (
    <section className="mx-auto flex w-full max-w-7xl flex-col items-start px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium text-muted-foreground">
        <span aria-hidden="true" className="size-1.5 rounded-full bg-success" />
        Courier management platform
      </span>

      <h1 className="mt-6 max-w-3xl font-heading text-4xl font-extrabold tracking-tight text-brand-dark sm:text-5xl lg:text-6xl">
        Send parcels across Bangladesh,{" "}
        <span className="text-primary">tracked end to end.</span>
      </h1>

      <p className="mt-5 max-w-xl text-base leading-7 text-muted-foreground sm:text-lg">
        Book a delivery, calculate fees, and follow every movement from pickup
        to doorstep.
      </p>

      <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
        <Button asChild size="lg" className="h-11 px-5 shadow-sm">
          <Link href="/merchant/sign-up">
            Become a Merchant
            <ArrowRight data-icon="inline-end" />
          </Link>
        </Button>
        <Button
          asChild
          size="lg"
          variant="outline"
          className="h-11 px-5"
        >
          <Link href="/track">Track a Parcel</Link>
        </Button>
      </div>
    </section>
  );
}
