import type { Metadata } from "next";

import { PlaceholderPage } from "@/components/layout/placeholder-page";

export const metadata: Metadata = {
  title: "Sign In",
};

export default function SignInPage() {
  return (
    <PlaceholderPage
      title="Sign in"
      description="Sign in to manage bookings, track your parcels, and view payment history."
    />
  );
}
