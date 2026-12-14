import { betterAuth } from "better-auth";
import { APIError } from "better-auth/api";
import { nextCookies } from "better-auth/next-js";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI;

if (!uri) {
  throw new Error("MONGODB_URI is not defined in the environment variables.");
}

const client = new MongoClient(uri);
const db = client.db(process.env.DB_NAME || "PercelPro");

const trustedOrigins = [process.env.BETTER_AUTH_URL].filter(
  (origin): origin is string => Boolean(origin)
);

const CREATABLE_ACCOUNT_TYPES = ["customer", "merchant"] as const;

export const auth = betterAuth({
  emailAndPassword: {
    enabled: true,
    minPasswordLength: 8,
    // Sign-up never issues a session: every account is sent to the sign-in page.
    autoSignIn: false,
  },
  user: {
    additionalFields: {
      // Trusted, server-owned fields. `input: false` keeps them out of the
      // client payload entirely, so role/status can never be forged.
      role: {
        type: "string",
        required: false,
        defaultValue: "customer",
        input: false,
        index: true,
      },
      status: {
        type: "string",
        required: false,
        defaultValue: "active",
        input: false,
        index: true,
      },
      // User-supplied profile fields.
      phone: { type: "string", required: false, input: true },
      // The only selector a client may send. It is normalized to
      // "customer" | "merchant" by the create hook and never returned.
      accountType: {
        type: "string",
        required: false,
        defaultValue: "customer",
        input: true,
        returned: false,
      },
      businessName: { type: "string", required: false, input: true },
      businessType: { type: "string", required: false, input: true },
      contactPerson: { type: "string", required: false, input: true },
    },
  },
  database: mongodbAdapter(db, {
    client,
  }),
  databaseHooks: {
    user: {
      create: {
        before: async (user) => {
          const record = user as typeof user & Record<string, unknown>;
          const requestedType =
            typeof record.accountType === "string"
              ? record.accountType
              : "customer";
          const isMerchant = (CREATABLE_ACCOUNT_TYPES as readonly string[]).includes(
            requestedType
          )
            ? requestedType === "merchant"
            : false;

          const data = { ...record };

          return {
            data: {
              ...data,
              // Same value the client may send, but normalized so a forged
              // {"accountType":"admin"} can only ever become "customer".
              accountType: isMerchant ? "merchant" : "customer",
              role: isMerchant ? "merchant" : "customer",
              status: isMerchant ? "pending" : "active",
            },
          };
        },
      },
    },
    session: {
      create: {
        before: async (session, context) => {
          const user = await context?.context.internalAdapter.findUserById(
            session.userId
          );

          if (!user) {
            return false;
          }

          const status = (user as typeof user & { status?: string }).status;

          if (status === "pending") {
            throw new APIError("FORBIDDEN", {
              code: "ACCOUNT_PENDING",
              message: "Your merchant account is awaiting approval.",
            });
          }

          if (status === "suspended") {
            throw new APIError("FORBIDDEN", {
              code: "ACCOUNT_SUSPENDED",
              message: "This account has been suspended.",
            });
          }
        },
      },
    },
  },
  trustedOrigins,
  plugins: [nextCookies()],
});

/**
 * Better Auth intentionally returns a generic success response when signing up
 * with an existing email (account-enumeration protection). The sign-up forms
 * want a real "email already in use" error, so they check first.
 *
 * `email` must be the same normalized value Better Auth stores (lowercase).
 */
export async function findAuthUserByEmail(email: string) {
  return db.collection("user").findOne<{ _id: string; role?: string; status?: string }>(
    { email: email.trim().toLowerCase() },
    { projection: { _id: 1, role: 1, status: 1 } }
  );
}
