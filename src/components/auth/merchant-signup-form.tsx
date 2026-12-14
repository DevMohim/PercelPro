"use client";

import { ArrowRight, Check, Loader2, Store } from "lucide-react";
import Link from "next/link";
import { useActionState, useState } from "react";

import {
  merchantSignUpAction,
  type AuthFormState,
} from "@/app/(auth)/actions";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";

import { AuthHeader } from "./auth-header";
import { Field } from "./field";
import { FormError } from "./form-error";
import { PasswordField } from "./password-field";

const initialState: AuthFormState = {};

const merchantBenefits = [
  "Volume-based delivery pricing",
  "Bulk booking and parcel history",
  "Dedicated merchant dashboard",
];

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3">
      <span className="text-[11px] font-semibold tracking-[0.14em] text-muted-foreground uppercase">
        {children}
      </span>
      <Separator className="flex-1" />
    </div>
  );
}

export function MerchantSignUpForm() {
  const [state, formAction, pending] = useActionState(
    merchantSignUpAction,
    initialState
  );
  const [businessType, setBusinessType] = useState<string>();
  const [acceptedTerms, setAcceptedTerms] = useState(false);

  return (
    <>
      <AuthHeader
        badge={
          <Badge className="gap-1.5 rounded-full bg-accent px-2.5 py-1 text-[10px] font-semibold tracking-[0.12em] text-accent-foreground uppercase ring-1 ring-brand-accent/30">
            <Store className="size-3" aria-hidden="true" />
            Merchant account
          </Badge>
        }
        eyebrow="Merchant account"
        title="Start shipping with ParcelPro"
        subtitle="Apply for a business account with volume pricing and a dedicated dashboard."
      />

      <form action={formAction} aria-busy={pending} className="mt-7 space-y-6" noValidate>
        <FormError message={state.formError} />

        <section className="space-y-4">
          <SectionHeading>Business details</SectionHeading>

          <Field
            id="business-name"
            name="businessName"
            type="text"
            label="Business name"
            placeholder="Your store or company"
            autoComplete="organization"
            defaultValue={state.values?.businessName}
            error={state.fieldErrors?.businessName}
          />

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label
                htmlFor="business-type"
                className="text-[13px] text-brand-dark"
              >
                Business type
              </Label>
              <Select value={businessType} onValueChange={setBusinessType}>
                <SelectTrigger
                  id="business-type"
                  aria-invalid={state.fieldErrors?.businessType ? true : undefined}
                  className="h-11 w-full bg-surface text-sm"
                >
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="ecommerce">E-commerce</SelectItem>
                  <SelectItem value="retail">Retail store</SelectItem>
                  <SelectItem value="wholesale">Wholesale</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
              <input
                type="hidden"
                name="businessType"
                value={businessType ?? ""}
              />
              {state.fieldErrors?.businessType ? (
                <p className="text-xs font-medium text-danger">
                  {state.fieldErrors.businessType}
                </p>
              ) : null}
            </div>

            <Field
              id="contact-person"
              name="contactPerson"
              type="text"
              label="Contact person"
              placeholder="Full name"
              autoComplete="name"
              defaultValue={state.values?.contactPerson}
              error={state.fieldErrors?.contactPerson}
            />
          </div>

          <Field
            id="business-phone"
            name="phone"
            type="tel"
            inputMode="tel"
            label="Business phone"
            placeholder="+880 17XX XXXXXX"
            autoComplete="tel"
            defaultValue={state.values?.phone}
            error={state.fieldErrors?.phone}
          />
        </section>

        <section className="space-y-4">
          <SectionHeading>Account security</SectionHeading>

          <Field
            id="merchant-email"
            name="email"
            type="email"
            label="Email address"
            placeholder="business@example.com"
            autoComplete="email"
            defaultValue={state.values?.email}
            error={state.fieldErrors?.email}
          />

          <PasswordField
            id="merchant-password"
            name="password"
            label="Password"
            placeholder="Create a password"
            autoComplete="new-password"
            error={state.fieldErrors?.password}
            showStrength
          />

          <PasswordField
            id="merchant-confirm-password"
            name="confirmPassword"
            label="Confirm password"
            placeholder="Re-enter your password"
            autoComplete="new-password"
            error={state.fieldErrors?.confirmPassword}
          />
        </section>

        <div className="flex items-start gap-2.5">
          <Checkbox
            id="merchant-terms"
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
            htmlFor="merchant-terms"
            className="cursor-pointer text-[13px] leading-5 text-muted-foreground"
          >
            I confirm the business details are accurate and agree to the{" "}
            <Link
              href="/merchant/sign-up"
              className="font-medium text-primary hover:underline"
            >
              Merchant Terms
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
              Submitting application…
            </>
          ) : (
            <>
              Apply for a merchant account
              <ArrowRight data-icon="inline-end" />
            </>
          )}
        </Button>
      </form>

      <div className="mt-6 rounded-xl border border-border bg-background p-4">
        <p className="text-[11px] font-semibold tracking-[0.14em] text-muted-foreground uppercase">
          Why ship with ParcelPro
        </p>
        <ul className="mt-3 space-y-2">
          {merchantBenefits.map((benefit) => (
            <li
              key={benefit}
              className="flex items-center gap-2 text-sm text-foreground"
            >
              <span className="grid size-4 shrink-0 place-items-center rounded-full bg-success/12 text-success">
                <Check className="size-3" aria-hidden="true" />
              </span>
              {benefit}
            </li>
          ))}
        </ul>
      </div>

      <p className="mt-5 text-center text-sm text-muted-foreground">
        Already have an account?{" "}
        <Link
          href="/sign-in"
          className="font-semibold text-primary hover:underline"
        >
          Sign in
        </Link>
      </p>
    </>
  );
}
