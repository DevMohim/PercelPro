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
import { Label } from "@/components/ui/label";

export const metadata: Metadata = {
  title: "Sign in",
};

export default function SignInPage() {
  return (
    <AuthCard className="mx-auto max-w-110">
      <AuthHeader
        eyebrow="Welcome back"
        title="Sign in to your account"
        subtitle="Track parcels, manage bookings, and view your payment history."
      />

      <div className="mt-7 space-y-4">
        <Field
          id="email"
          name="email"
          type="email"
          label="Email address"
          placeholder="you@example.com"
          autoComplete="email"
        />

        <PasswordField
          id="password"
          name="password"
          label="Password"
          placeholder="Enter your password"
          autoComplete="current-password"
          labelAction={
            <Link
              href="/sign-in"
              className="text-xs font-medium text-primary hover:underline"
            >
              Forgot password?
            </Link>
          }
        />

        <div className="flex items-center gap-2.5 pt-1">
          <Checkbox id="remember" name="remember" />
          <Label
            htmlFor="remember"
            className="text-[13px] font-normal text-muted-foreground"
          >
            Keep me signed in
          </Label>
        </div>
      </div>

      <Button
        type="button"
        className="mt-6 h-11 w-full text-sm shadow-sm hover:bg-primary/90"
      >
        Sign In
        <ArrowRight data-icon="inline-end" />
      </Button>

      <AuthDivider className="mt-6" />
      <GoogleButton label="Continue with Google" />

      <p className="mt-6 text-center text-sm text-muted-foreground">
        New to ParcelPro?{" "}
        <Link
          href="/sign-up"
          className="font-semibold text-primary hover:underline"
        >
          Create an account
        </Link>
      </p>

      <p className="mt-4 border-t border-border pt-4 text-center text-sm text-muted-foreground">
        Shipping regularly?{" "}
        <Link
          href="/merchant/sign-up"
          className="font-semibold text-brand-dark underline-offset-4 hover:text-primary hover:underline"
        >
          Become a merchant
        </Link>
      </p>
    </AuthCard>
  );
}
