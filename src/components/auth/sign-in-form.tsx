"use client";

import { ArrowRight, Loader2 } from "lucide-react";
import Link from "next/link";
import { useActionState, useState } from "react";

import { signInAction, type AuthFormState } from "@/app/(auth)/actions";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";

import { AuthDivider } from "./auth-divider";
import { Field } from "./field";
import { FormError } from "./form-error";
import { GoogleButton } from "./google-button";
import { PasswordField } from "./password-field";

const initialState: AuthFormState = {};

export function SignInForm() {
  const [state, formAction, pending] = useActionState(
    signInAction,
    initialState
  );
  const [remember, setRemember] = useState(false);

  return (
    <>
      <form action={formAction} aria-busy={pending} className="mt-7 space-y-4" noValidate>
        <FormError message={state.formError} />

        <Field
          id="email"
          name="email"
          type="email"
          label="Email address"
          placeholder="you@example.com"
          autoComplete="email"
          defaultValue={state.values?.email}
          error={state.fieldErrors?.email}
        />

        <PasswordField
          id="password"
          name="password"
          label="Password"
          placeholder="Enter your password"
          autoComplete="current-password"
          error={state.fieldErrors?.password}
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
          <Checkbox
            id="remember"
            checked={remember}
            onCheckedChange={(value) => setRemember(value === true)}
          />
          <input type="hidden" name="rememberMe" value={remember ? "on" : "off"} />
          <label
            htmlFor="remember"
            className="cursor-pointer text-[13px] text-muted-foreground select-none"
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
      <GoogleButton label="Continue with Google" disabled />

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
    </>
  );
}
