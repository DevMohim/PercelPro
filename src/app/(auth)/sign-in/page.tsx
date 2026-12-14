import type { Metadata } from "next";

import { AuthCard } from "@/components/auth/auth-card";
import { AuthHeader } from "@/components/auth/auth-header";
import { SignInForm } from "@/components/auth/sign-in-form";

export const metadata: Metadata = {
  title: "Sign in",
};

export default function SignInPage() {
  return (
    <AuthCard className="mx-auto max-w-[440px]">
      <AuthHeader
        eyebrow="Welcome back"
        title="Sign in to your account"
        subtitle="Track parcels, manage bookings, and view your payment history."
      />

      <SignInForm />
    </AuthCard>
  );
}
