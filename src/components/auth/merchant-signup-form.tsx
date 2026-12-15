"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowRight, Check, Loader2, Store } from "lucide-react";

import { signUp } from "@/lib/auth-client";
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

type BusinessType = "ecommerce" | "retail" | "wholesale" | "other";

const merchantBenefits = [
  "Volume-based delivery pricing",
  "Bulk booking and parcel history",
  "Dedicated merchant dashboard",
];

type FieldErrors = {
  businessName?: string;
  businessType?: string;
  contactPerson?: string;
  phone?: string;
  email?: string;
  password?: string;
  confirmPassword?: string;
  terms?: string;
};

// 017XXXXXXXX, 88017XXXXXXXX, +88017XXXXXXXX সবই +880 ফরম্যাটে normalize হয়
function normalizeBdPhone(raw: string): string | null {
  const digits = raw.replace(/[\s-]/g, "");
  const match = digits.match(/^(?:\+?880|0)?(1[3-9]\d{8})$/);
  return match ? `+880${match[1]}` : null;
}

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3">
      <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
        {children}
      </span>
      <Separator className="flex-1" />
    </div>
  );
}

export function MerchantSignUpForm() {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [businessType, setBusinessType] = useState<BusinessType>();
  const [acceptedTerms, setAcceptedTerms] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setFormError(null);
    setFieldErrors({});

    const form = new FormData(e.currentTarget);
    const businessName = String(form.get("businessName") ?? "").trim();
    const contactPerson = String(form.get("contactPerson") ?? "").trim();
    const phone = normalizeBdPhone(String(form.get("phone") ?? ""));
    const email = String(form.get("email") ?? "")
      .trim()
      .toLowerCase();
    const password = String(form.get("password") ?? "");
    const confirmPassword = String(form.get("confirmPassword") ?? "");

    const errors: FieldErrors = {};
    if (!businessName) errors.businessName = "Business name is required";
    if (!businessType) errors.businessType = "Select a business type";
    if (!contactPerson) errors.contactPerson = "Contact person is required";
    if (!phone) errors.phone = "Enter a valid Bangladeshi phone number";
    if (!email) errors.email = "Email is required";
    if (password.length < 8)
      errors.password = "Password must be at least 8 characters";
    if (confirmPassword !== password)
      errors.confirmPassword = "Passwords do not match";
    if (!acceptedTerms) errors.terms = "You must accept the terms to continue";

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    setPending(true);
    try {
      // Better Auth duplicate email-এ generic success দেয়, তাই আগে আলাদাভাবে যাচাই করা হচ্ছে
      const { available } = await checkEmailAvailable(email);
      if (!available) {
        setFieldErrors({ email: "This email is already in use" });
        return;
      }

      // role ও status client থেকে পাঠানো হচ্ছে না।
      // accountType "merchant" হলে server hook নিজে role = merchant, status = pending বসায়।
      const { error } = await signUp.email({
        email,
        password,
        name: contactPerson,
        phone: phone!,
        businessName,
        businessType: businessType!,
        contactPerson,
        accountType: "merchant",
      });

      if (error) {
        setFormError(
          error.status === 422
            ? "An account with this email already exists."
            : (error.message ??
                "Could not submit your application. Please try again."),
        );
        return;
      }

      // autoSignIn বন্ধ থাকায় session তৈরি হয়নি, সরাসরি pending page-এ পাঠানো হচ্ছে
      router.push("/merchant/pending");
    } catch (err) {
      console.error("Merchant sign-up failed:", err);
      setFormError(
        "Something went wrong. Please check your connection and try again.",
      );
    } finally {
      setPending(false);
    }
  }

  return (
    <>
      <Badge className="gap-1.5 rounded-full bg-accent px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-accent-foreground ring-1 ring-brand-accent/30">
        <Store className="size-3" aria-hidden="true" />
        Merchant account
      </Badge>

      <AuthHeader
        eyebrow="Merchant account"
        title="Start shipping with ParcelPro"
        subtitle="Apply for a business account with volume pricing and a dedicated dashboard."
      />

      <form
        onSubmit={handleSubmit}
        aria-busy={pending}
        className="mt-7 space-y-6"
        noValidate
      >
        <FormError message={formError ?? undefined} />

        <section className="space-y-4">
          <SectionHeading>Business details</SectionHeading>

          <Field
            id="business-name"
            name="businessName"
            type="text"
            label="Business name"
            placeholder="Your store or company"
            autoComplete="organization"
            error={fieldErrors.businessName}
          />

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="business-type" className="text-[13px]">
                Business type
              </Label>
              <Select
                value={businessType}
                onValueChange={(v) => setBusinessType(v as BusinessType)}
              >
                <SelectTrigger
                  id="business-type"
                  aria-invalid={fieldErrors.businessType ? true : undefined}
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
              {fieldErrors.businessType ? (
                <p className="text-xs font-medium text-danger">
                  {fieldErrors.businessType}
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
              error={fieldErrors.contactPerson}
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
            error={fieldErrors.phone}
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
            error={fieldErrors.email}
          />

          <PasswordField
            id="merchant-password"
            name="password"
            label="Password"
            placeholder="Create a password"
            autoComplete="new-password"
            error={fieldErrors.password}
            showStrength
          />

          <PasswordField
            id="merchant-confirm-password"
            name="confirmPassword"
            label="Confirm password"
            placeholder="Re-enter your password"
            autoComplete="new-password"
            error={fieldErrors.confirmPassword}
          />
        </section>

        <div className="flex items-start gap-2.5">
          <Checkbox
            id="merchant-terms"
            checked={acceptedTerms}
            onCheckedChange={(value) => setAcceptedTerms(value === true)}
            className="mt-0.5"
          />
          <label
            htmlFor="merchant-terms"
            className="cursor-pointer text-[13px] leading-5 text-muted-foreground"
          >
            I confirm the business details are accurate and agree to the{" "}
            <Link
              href="/merchant/terms"
              className="font-medium text-primary hover:underline"
            >
              Merchant Terms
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
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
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

async function checkEmailAvailable(email: string): Promise<{ available: boolean }> {
  const response = await fetch(
    `/api/auth/check-email?email=${encodeURIComponent(email)}`,
    {
      method: "GET",
      headers: { Accept: "application/json" },
    },
  );

  if (!response.ok) {
    throw new Error("Could not verify email availability.");
  }

  const data = (await response.json()) as { available?: boolean };

  if (typeof data.available !== "boolean") {
    throw new Error("Invalid email availability response.");
  }

  return { available: data.available };
}
