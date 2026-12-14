"use client";

import { ArrowRight, Loader2 } from "lucide-react";
import Link from "next/link";
import { useActionState, useState } from "react";

import { signUpAction, type AuthFormState } from "@/app/(auth)/actions";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";

import { AuthDivider } from "./auth-divider";
import { Field } from "./field";
import { FormError } from "./form-error";
import { GoogleButton } from "./google-button";
import { PasswordField } from "./password-field";

const initialState: AuthFormState = {};

export function SignUpForm() {
  const [state, formAction, pending] = useActionState(
    signUpAction,
    initialState
  );
  const [acceptedTerms, setAcceptedTerms] = useState(false);

  return (
    <>
      <form action={formAction} aria-busy={pending} className="mt-7 space-y-4" noValidate>
        <FormError message={state.formError} />

        <Field
          id="full-name"
          name="name"
          type="text"
          label="Full name"
          placeholder="Rahim Uddin"
          autoComplete="name"
          defaultValue={state.values?.name}
          error={state.fieldErrors?.name}
        />

        <Field
          id="signup-email"
          name="email"
          type="email"
          label="Email address"
          placeholder="you@example.com"
          autoComplete="email"
          defaultValue={state.values?.email}
          error={state.fieldErrors?.email}
        />

        <Field
          id="signup-phone"
          name="phone"
          type="tel"
          inputMode="tel"
          label="Phone number"
          placeholder="+880 17XX XXXXXX"
          autoComplete="tel"
          defaultValue={state.values?.phone}
          error={state.fieldErrors?.phone}
          hint="We use this number for delivery updates."
        />

        <PasswordField
          id="signup-password"
          name="password"
          label="Password"
          placeholder="Create a password"
          autoComplete="new-password"
          error={state.fieldErrors?.password}
          showStrength
        />

        <div className="flex items-start gap-2.5 pt-1">
          <Checkbox
            id="terms"
            checked={acceptedTerms}
            onCheckedChange={(value) => setAcceptedTerms(value === true)}
            className="mt-0.5"
          />
          <input
            type="hidden"
            name="terms"
            value={acceptedTerms ? "on" : "off"}
          />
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
        {state.fieldErrors?.terms ? (
          <p className="text-xs font-medium text-danger">
            {state.fieldErrors.terms}
          </p>
        ) : null}

        <Button
          type="submit"
          disabled={pending}
          className="h-11 w-full text-sm shadow-sm hover:bg-primary/90"
        >
          {pending ? (
            <>
              <Loader2 className="animate-spin" aria-hidden="true" />
              Creating account…
            </>
          ) : (
            <>
              Create account
              <ArrowRight data-icon="inline-end" />
            </>
          )}
        </Button>
      </form>

      <AuthDivider className="mt-6" />
      <GoogleButton label="Sign up with Google" disabled />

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
    </>
  );
}
