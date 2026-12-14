import type { ReactNode } from "react";

type PlaceholderPageProps = {
  title: string;
  description: string;
  children?: ReactNode;
};

export function PlaceholderPage({
  title,
  description,
  children,
}: PlaceholderPageProps) {
  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="max-w-2xl">
        <p className="text-xs font-semibold tracking-[0.14em] text-primary uppercase">
          Coming soon
        </p>
        <h1 className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-brand-dark sm:text-4xl">
          {title}
        </h1>
        <p className="mt-4 text-base leading-7 text-muted-foreground">
          {description}
        </p>
      </div>

      <div className="mt-10 rounded-xl border border-dashed border-border bg-surface p-6 sm:p-8">
        <p className="text-sm leading-6 text-muted-foreground">
          This page is a placeholder created so the navigation is fully
          clickable while the feature is being built.
        </p>
        {children}
      </div>
    </div>
  );
}
