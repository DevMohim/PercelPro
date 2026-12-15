"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowRight, Loader2 } from "lucide-react";

import { signIn } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";

import { AuthDivider } from "./auth-divider";
import { Field } from "./field";
import { FormError } from "./form-error";
import { GoogleButton } from "./google-button";
import { PasswordField } from "./password-field";

const dashboardByRole: Record<string, string> = {
  admin: "/admin/dashboard",
  customer: "/customer/dashboard",
  "branch-operator": "/operator/dashboard",
  merchant: "/merchant/dashboard",
};

export function SignInForm() {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<{
    email?: string;
    password?: string;
  }>({});
  const [remember, setRemember] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setFormError(null);
    setFieldErrors({});

    const form = new FormData(e.currentTarget);
    const email = String(form.get("email") ?? "").trim();
    const password = String(form.get("password") ?? "");

    const errors: { email?: string; password?: string } = {};
    if (!email) errors.email = "Email is required";
    if (!password) errors.password = "Password is required";
    if (errors.email || errors.password) {
      setFieldErrors(errors);
      return;
    }

    setPending(true);

    try {
      const { data, error } = await signIn.email({
        email,
        password,
        rememberMe: remember,
      });
      setPending(false);

      if (error) {
        setFormError("Email or password is incorrect.");
        return;
      }
      if (!data?.user) {
        setFormError("Sign in failed. Please try again.");
        return;
      }

      if (data.user.role && dashboardByRole[data.user.role]) {
        router.push(`/dashboard/${data.user.role}`);
        router.refresh();
      } else {
        router.push("/");
        router.refresh();
      }
    } catch (error) {
      console.error("Sign in failed:", error);
      setFormError("An unexpected error occurred. Please try again.");
      return;
    } finally {
      setPending(false);
    }
  }

  // async function handleGoogleSignIn() {
  //   setFormError(null);
  //   await signIn.social({
  //     provider: "google",
  //     callbackURL: `${window.location.origin}/`,
  //   });
  // }

  return (
    <>
      <GoogleButton label="Continue with Google" />

      <AuthDivider className="mt-6" />

      <form
        onSubmit={handleSubmit}
        aria-busy={pending}
        className="mt-6 space-y-4"
        noValidate
      >
        <FormError message={formError ?? undefined} />

        <Field
          id="email"
          name="email"
          type="email"
          label="Email address"
          placeholder="you@example.com"
          autoComplete="email"
          error={fieldErrors.email}
        />

        <PasswordField
          id="password"
          name="password"
          label="Password"
          placeholder="Enter your password"
          autoComplete="current-password"
          error={fieldErrors.password}
          labelAction={
            <Link
              href="/forgot-password"
              className="text-xs font-medium text-primary hover:underline"
            >
              Forgot password?
            </Link>
          }
        />

        <div className="flex items-center gap-2.5 pt-1">
          <Checkbox
            id="remember"
            checked={remember}
            onCheckedChange={(value) => setRemember(value === true)}
          />
          <label
            htmlFor="remember"
            className="cursor-pointer select-none text-[13px] text-muted-foreground"
          >
            Keep me signed in
          </label>
        </div>

        <Button
          type="submit"
          disabled={pending}
          className="h-11 w-full text-sm shadow-sm hover:bg-primary/90"
        >
          {pending ? (
            <>
              <Loader2 className="animate-spin" aria-hidden="true" />
              Signing in…
            </>
          ) : (
            <>
              Sign In
              <ArrowRight data-icon="inline-end" />
            </>
          )}
        </Button>
      </form>

      <AuthDivider className="mt-6" />

      <p className="mt-6 text-center text-sm text-muted-foreground">
        New to ParcelPro?{" "}
        <Link
          href="/sign-up"
          className="font-semibold text-primary hover:underline"
        >
          Create new account
        </Link>
      </p>
    </>
  );
}
