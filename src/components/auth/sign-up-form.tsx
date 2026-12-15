"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowRight, Loader2 } from "lucide-react";

import { signUp } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";

import { AuthDivider } from "./auth-divider";
import { Field } from "./field";
import { FormError } from "./form-error";
import { GoogleButton } from "./google-button";
import { PasswordField } from "./password-field";

type FieldErrors = {
  name?: string;
  email?: string;
  phone?: string;
  password?: string;
  terms?: string;
};

// 017XXXXXXXX, 88017XXXXXXXX, +88017XXXXXXXX সব গ্রহণ করে +880 দিয়ে normalize করা হয়
function normalizeBdPhone(raw: string): string | null {
  const digits = raw.replace(/[\s-]/g, "");
  const match = digits.match(/^(?:\+?880|0)?(1[3-9]\d{8})$/);
  return match ? `+880${match[1]}` : null;
}

export function SignUpForm() {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [acceptedTerms, setAcceptedTerms] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setFormError(null);
    setFieldErrors({});

    const form = new FormData(e.currentTarget);
    const name = String(form.get("name") ?? "").trim();
    const email = String(form.get("email") ?? "").trim();
    const phoneRaw = String(form.get("phone") ?? "");
    const password = String(form.get("password") ?? "");

    const phone = normalizeBdPhone(phoneRaw);

    const errors: FieldErrors = {};
    if (!name) errors.name = "Full name is required";
    if (!email) errors.email = "Email is required";
    if (!phone) errors.phone = "Enter a valid Bangladeshi phone number";
    if (password.length < 8)
      errors.password = "Password must be at least 8 characters";
    if (!acceptedTerms) errors.terms = "You must accept the terms to continue";

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    setPending(true);
    try {
      // role পাঠানো হচ্ছে না; Express-এ defaultValue "customer" থেকে সেট হবে
      const { error } = await signUp.email({
        name,
        email,
        password,
        phone: phone!,
      });

      if (error) {
        setFormError(
          error.status === 422
            ? "An account with this email already exists."
            : "Could not create your account. Please try again.",
        );
        return;
      }

      router.push(`/dashboard/customer}`);
      router.refresh();
    } catch (err) {
      console.error("Sign-up failed:", err);
      setFormError(
        "Something went wrong. Please check your connection and try again.",
      );
    } finally {
      setPending(false);
    }
  }

  // async function handleGoogleSignUp() {
  //   setFormError(null);
  //   try {
  //     const { error } = await signIn.social({
  //       provider: "google",
  //       callbackURL: `${window.location.origin}/customer/dashboard`,
  //     });
  //     if (error) setFormError("Google sign-up is unavailable right now.");
  //   } catch (err) {
  //     console.error("Google sign-up failed:", err);
  //     setFormError("Could not start Google sign-up. Please try again.");
  //   }
  // }

  return (
    <>
      <GoogleButton label="Sign up with Google" />

      <AuthDivider className="mt-6" />

      <form
        onSubmit={handleSubmit}
        aria-busy={pending}
        className="mt-6 space-y-4"
        noValidate
      >
        <FormError message={formError ?? undefined} />

        <Field
          id="full-name"
          name="name"
          type="text"
          label="Full name"
          placeholder="Rahim Uddin"
          autoComplete="name"
          error={fieldErrors.name}
        />

        <Field
          id="signup-email"
          name="email"
          type="email"
          label="Email address"
          placeholder="you@example.com"
          autoComplete="email"
          error={fieldErrors.email}
        />

        <Field
          id="signup-phone"
          name="phone"
          type="tel"
          inputMode="tel"
          label="Phone number"
          placeholder="+880 17XX XXXXXX"
          autoComplete="tel"
          error={fieldErrors.phone}
          hint="We use this number for delivery updates."
        />

        <PasswordField
          id="signup-password"
          name="password"
          label="Password"
          placeholder="Create a password"
          autoComplete="new-password"
          error={fieldErrors.password}
          showStrength
        />

        <div className="flex items-start gap-2.5 pt-1">
          <Checkbox
            id="terms"
            checked={acceptedTerms}
            onCheckedChange={(value) => setAcceptedTerms(value === true)}
            className="mt-0.5"
          />
          <label
            htmlFor="terms"
            className="cursor-pointer text-[13px] leading-5 text-muted-foreground"
          >
            I agree to the{" "}
            <Link
              href="/terms"
              className="font-medium text-primary hover:underline"
            >
              Terms of Service
            </Link>{" "}
            and{" "}
            <Link
              href="/privacy"
              className="font-medium text-primary hover:underline"
            >
              Privacy Policy
            </Link>
            .
          </label>
        </div>
        {fieldErrors.terms ? (
          <p className="text-xs font-medium text-danger">{fieldErrors.terms}</p>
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
          className="font-semibold text-primary underline-offset-4 hover:underline"
        >
          Apply as a merchant
        </Link>
      </p>
    </>
  );
}
