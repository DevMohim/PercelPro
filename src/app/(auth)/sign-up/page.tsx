import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { AuthCard } from "@/components/auth/auth-card";
import { AuthDivider } from "@/components/auth/auth-divider";
import { AuthHeader } from "@/components/auth/auth-header";
import { Field } from "@/components/auth/field";
import { GoogleButton } from "@/components/auth/google-button";
import { PasswordField } from "@/components/auth/password-field";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";

export const metadata: Metadata = {
  title: "Create account",
};

export default function SignUpPage() {
  return (
    <AuthCard className="mx-auto max-w-110">
      <AuthHeader
        eyebrow="Get started"
        title="Create your account"
        subtitle="Book prepaid or cash-on-delivery parcels and follow every step of the journey."
      />

      <div className="mt-7 space-y-4">
        <Field
          id="full-name"
          name="fullName"
          type="text"
          label="Full name"
          placeholder="Rahim Uddin"
          autoComplete="name"
        />

        <Field
          id="signup-email"
          name="email"
          type="email"
          label="Email address"
          placeholder="you@example.com"
          autoComplete="email"
        />

        <Field
          id="signup-phone"
          name="phone"
          type="tel"
          inputMode="tel"
          label="Phone number"
          placeholder="+880 17XX XXXXXX"
          autoComplete="tel"
          hint="We use this number for delivery updates."
        />

        <PasswordField
          id="signup-password"
          name="password"
          label="Password"
          placeholder="Create a password"
          autoComplete="new-password"
          showStrength
        />

        <div className="flex items-start gap-2.5 pt-1">
          <Checkbox id="terms" name="terms" className="mt-0.5" />
          <label
            htmlFor="terms"
            className="cursor-pointer text-[13px] leading-5 text-muted-foreground"
          >
            I agree to the{" "}
            <Link
              href="/sign-up"
              className="font-medium text-primary hover:underline"
            >
              Terms of Service
            </Link>{" "}
            and{" "}
            <Link
              href="/sign-up"
              className="font-medium text-primary hover:underline"
            >
              Privacy Policy
            </Link>
            .
          </label>
        </div>
      </div>

      <Button
        type="button"
        className="mt-6 h-11 w-full text-sm shadow-sm hover:bg-primary/90"
      >
        Create account
        <ArrowRight data-icon="inline-end" />
      </Button>

      <AuthDivider className="mt-6" />
      <GoogleButton label="Sign up with Google" />

      <p className="mt-6 text-center text-sm text-muted-foreground">
        Already have an account?{" "}
        <Link
          href="/sign-in"
          className="font-semibold text-primary hover:underline"
        >
          Sign in
        </Link>
      </p>

      <p className="mt-4 border-t border-border pt-4 text-center text-sm text-muted-foreground">
        Business shipper?{" "}
        <Link
          href="/merchant/sign-up"
          className="font-semibold text-brand-dark underline-offset-4 hover:text-primary hover:underline"
        >
          Apply as a merchant
        </Link>
      </p>
    </AuthCard>
  );
}
