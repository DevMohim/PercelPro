import type { Metadata } from "next";
import { ArrowRight, Check, Store } from "lucide-react";
import Link from "next/link";

import { AuthCard } from "@/components/auth/auth-card";
import { AuthHeader } from "@/components/auth/auth-header";
import { Field } from "@/components/auth/field";
import { PasswordField } from "@/components/auth/password-field";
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

export const metadata: Metadata = {
  title: "Merchant sign up",
};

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

export default function MerchantSignUpPage() {
  return (
    <AuthCard className="mx-auto max-w-135">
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

      <div className="mt-7 space-y-6">
        <section className="space-y-4">
          <SectionHeading>Business details</SectionHeading>

          <Field
            id="business-name"
            name="businessName"
            type="text"
            label="Business name"
            placeholder="Your store or company"
            autoComplete="organization"
          />

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label
                htmlFor="business-type"
                className="text-[13px] text-brand-dark"
              >
                Business type
              </Label>
              <Select name="businessType">
                <SelectTrigger
                  id="business-type"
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
            </div>

            <Field
              id="contact-person"
              name="contactPerson"
              type="text"
              label="Contact person"
              placeholder="Full name"
              autoComplete="name"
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
          />

          <PasswordField
            id="merchant-password"
            name="password"
            label="Password"
            placeholder="Create a password"
            autoComplete="new-password"
            showStrength
          />

          <PasswordField
            id="merchant-confirm-password"
            name="confirmPassword"
            label="Confirm password"
            placeholder="Re-enter your password"
            autoComplete="new-password"
          />
        </section>

        <div className="flex items-start gap-2.5">
          <Checkbox id="merchant-terms" name="terms" className="mt-0.5" />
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
      </div>

      <Button
        type="button"
        className="mt-6 h-11 w-full text-sm shadow-sm hover:bg-primary/90"
      >
        Apply for a merchant account
        <ArrowRight data-icon="inline-end" />
      </Button>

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
    </AuthCard>
  );
}
