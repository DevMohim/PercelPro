"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { toast } from "sonner";

type FlashToast = {
  kind: "success" | "info";
  title: string;
  description: string;
};

const statusToasts: Record<string, FlashToast> = {
  created: {
    kind: "success",
    title: "Account created",
    description:
      "Your ParcelPro account is ready. Sign in to start booking parcels.",
  },
  "merchant-pending": {
    kind: "info",
    title: "Application received",
    description:
      "Merchant accounts are reviewed before activation. You'll be able to sign in once approved.",
  },
};

const signedInToast: FlashToast = {
  kind: "success",
  title: "Signed in successfully",
  description: "Welcome back to ParcelPro.",
};

/**
 * Shows a toast for one-shot redirect flags (`?signed-in=1`,
 * `?status=created|merchant-pending`) and then removes them from the URL so a
 * refresh or a shared link does not repeat the message.
 */
export function FlashToasts() {
  const pathname = usePathname();

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const toasts: FlashToast[] = [];

    if (params.get("signed-in") === "1") {
      toasts.push(signedInToast);
      params.delete("signed-in");
    }

    const status = params.get("status");
    const statusToast = status ? statusToasts[status] : undefined;

    if (statusToast) {
      toasts.push(statusToast);
      params.delete("status");
    }

    if (toasts.length === 0) return;

    for (const item of toasts) {
      if (item.kind === "success") {
        toast.success(item.title, { description: item.description });
      } else {
        toast.info(item.title, { description: item.description });
      }
    }

    const search = params.toString();
    window.history.replaceState(
      null,
      "",
      `${window.location.pathname}${search ? `?${search}` : ""}${window.location.hash}`
    );
  }, [pathname]);

  return null;
}
