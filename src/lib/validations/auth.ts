import { z } from "zod";

export const BUSINESS_TYPES = [
  "ecommerce",
  "retail",
  "wholesale",
  "other",
] as const;

export type BusinessType = (typeof BUSINESS_TYPES)[number];

const emailField = z
  .string()
  .trim()
  .min(1, "Email is required.")
  .max(254, "Email is too long.")
  .pipe(z.email("Enter a valid email address."));

const passwordField = z
  .string()
  .min(8, "Use at least 8 characters.")
  .max(128, "Password is too long.");

const nameField = z
  .string()
  .trim()
  .min(2, "Enter your full name.")
  .max(80, "Name is too long.");

const phoneField = z
  .string()
  .trim()
  .transform((value) => value.replace(/[\s\-()]/g, ""))
  .refine(
    (value) => /^(?:\+?880|0)1[3-9]\d{8}$/.test(value),
    "Enter a valid Bangladeshi mobile number."
  );

export const signInSchema = z.object({
  email: emailField,
  password: z.string().min(1, "Enter your password."),
  rememberMe: z.boolean(),
});

export const signUpSchema = z.object({
  name: nameField,
  email: emailField,
  phone: phoneField,
  password: passwordField,
  terms: z.literal(true, "Please accept the terms to continue."),
});

export const merchantSignUpSchema = z
  .object({
    businessName: z
      .string()
      .trim()
      .min(2, "Enter your business name.")
      .max(120, "Business name is too long."),
    businessType: z.enum(BUSINESS_TYPES, "Select a business type."),
    contactPerson: nameField,
    phone: phoneField,
    email: emailField,
    password: passwordField,
    confirmPassword: z.string().min(1, "Confirm your password."),
    terms: z.literal(true, "Please accept the merchant terms."),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match.",
    path: ["confirmPassword"],
  });
