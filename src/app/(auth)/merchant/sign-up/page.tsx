import type { Metadata } from "next";

import { AuthCard } from "@/components/auth/auth-card";
import { MerchantSignUpForm } from "@/components/auth/merchant-signup-form";

export const metadata: Metadata = {
  title: "Merchant sign up",
};

export default function MerchantSignUpPage() {
  return (
    <AuthCard className="mx-auto max-w-[540px]">
      <MerchantSignUpForm />
    </AuthCard>
  );
}
