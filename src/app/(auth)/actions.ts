"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { z } from "zod";

import { auth, findAuthUserByEmail } from "@/lib/auth";
import {
  merchantSignUpSchema,
  signInSchema,
  signUpSchema,
} from "@/lib/validations/auth";

export type AuthFormState = {
  formError?: string;
  fieldErrors?: Record<string, string>;
  values?: Record<string, string>;
};

function toFieldErrors(error: z.ZodError): Record<string, string> {
  const result: Record<string, string> = {};

  for (const issue of error.issues) {
    const key = issue.path[0];
    if (typeof key === "string" && !result[key]) {
      result[key] = issue.message;
    }
  }

  return result;
}

function getAuthErrorCode(error: unknown): string | undefined {
  if (typeof error !== "object" || error === null) return undefined;

  const withBody = error as {
    body?: { code?: string };
    code?: string;
  };

  return withBody.body?.code ?? withBody.code;
}

function mapAuthError(error: unknown): string {
  switch (getAuthErrorCode(error)) {
    case "INVALID_EMAIL_OR_PASSWORD":
      return "Incorrect email or password.";
    case "USER_ALREADY_EXISTS":
    case "USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL":
      return "An account with this email already exists.";
    case "PASSWORD_TOO_SHORT":
      return "Use at least 8 characters for your password.";
    case "PASSWORD_TOO_LONG":
      return "That password is too long.";
    case "ACCOUNT_PENDING":
      return "Your merchant account is awaiting approval. We'll email you once it's active.";
    case "ACCOUNT_SUSPENDED":
      return "This account has been suspended. Please contact support.";
    case "INVALID_EMAIL":
      return "Enter a valid email address.";
    default:
      return "Something went wrong. Please try again.";
  }
}

export async function signInAction(
  _previousState: AuthFormState,
  formData: FormData
): Promise<AuthFormState> {
  const email = String(formData.get("email") ?? "");
  const parsed = signInSchema.safeParse({
    email,
    password: String(formData.get("password") ?? ""),
    rememberMe: formData.get("rememberMe") === "on",
  });

  if (!parsed.success) {
    return {
      fieldErrors: toFieldErrors(parsed.error),
      values: { email },
    };
  }

  try {
    await auth.api.signInEmail({
      body: {
        email: parsed.data.email,
        password: parsed.data.password,
        rememberMe: parsed.data.rememberMe,
      },
      headers: await headers(),
    });
  } catch (error) {
    return { formError: mapAuthError(error), values: { email } };
  }

  redirect("/?signed-in=1");
}

export async function signUpAction(
  _previousState: AuthFormState,
  formData: FormData
): Promise<AuthFormState> {
  const raw = {
    name: String(formData.get("name") ?? ""),
    email: String(formData.get("email") ?? ""),
    phone: String(formData.get("phone") ?? ""),
  };

  const parsed = signUpSchema.safeParse({
    ...raw,
    password: String(formData.get("password") ?? ""),
    terms: formData.get("terms") === "on",
  });

  if (!parsed.success) {
    return { fieldErrors: toFieldErrors(parsed.error), values: raw };
  }

  const existing = await findAuthUserByEmail(parsed.data.email);

  if (existing) {
    return {
      fieldErrors: { email: "An account with this email already exists." },
      values: raw,
    };
  }

  try {
    await auth.api.signUpEmail({
      body: {
        name: parsed.data.name,
        email: parsed.data.email.toLowerCase(),
        password: parsed.data.password,
        phone: parsed.data.phone,
        accountType: "customer",
      },
      headers: await headers(),
    });
  } catch (error) {
    return { formError: mapAuthError(error), values: raw };
  }

  redirect("/sign-in?status=created");
}

export async function merchantSignUpAction(
  _previousState: AuthFormState,
  formData: FormData
): Promise<AuthFormState> {
  const raw = {
    businessName: String(formData.get("businessName") ?? ""),
    businessType: String(formData.get("businessType") ?? ""),
    contactPerson: String(formData.get("contactPerson") ?? ""),
    phone: String(formData.get("phone") ?? ""),
    email: String(formData.get("email") ?? ""),
  };

  const parsed = merchantSignUpSchema.safeParse({
    ...raw,
    password: String(formData.get("password") ?? ""),
    confirmPassword: String(formData.get("confirmPassword") ?? ""),
    terms: formData.get("terms") === "on",
  });

  if (!parsed.success) {
    return { fieldErrors: toFieldErrors(parsed.error), values: raw };
  }

  const existing = await findAuthUserByEmail(parsed.data.email);

  if (existing) {
    return {
      fieldErrors: { email: "An account with this email already exists." },
      values: raw,
    };
  }

  try {
    await auth.api.signUpEmail({
      body: {
        name: parsed.data.contactPerson,
        email: parsed.data.email.toLowerCase(),
        password: parsed.data.password,
        phone: parsed.data.phone,
        accountType: "merchant",
        businessName: parsed.data.businessName,
        businessType: parsed.data.businessType,
        contactPerson: parsed.data.contactPerson,
      },
      headers: await headers(),
    });
  } catch (error) {
    return { formError: mapAuthError(error), values: raw };
  }

  redirect("/sign-in?status=merchant-pending");
}
