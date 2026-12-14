import type { Metadata } from "next";

import { AuthCard } from "@/components/auth/auth-card";
import { AuthHeader } from "@/components/auth/auth-header";
import { SignUpForm } from "@/components/auth/sign-up-form";

export const metadata: Metadata = {
  title: "Create account",
};

export default function SignUpPage() {
  return (
    <AuthCard className="mx-auto max-w-[440px]">
      <AuthHeader
        eyebrow="Get started"
        title="Create your account"
        subtitle="Book prepaid or cash-on-delivery parcels and follow every step of the journey."
      />

      <SignUpForm />
    </AuthCard>
  );
}
