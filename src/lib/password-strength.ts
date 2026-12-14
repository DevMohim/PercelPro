export type PasswordStrengthTone = "neutral" | "danger" | "warning" | "success";

export type PasswordStrengthResult = {
  /** 0–4, how many of the four strength segments are filled. */
  score: number;
  label: "Too weak" | "Weak" | "Fair" | "Good" | "Strong";
  tone: PasswordStrengthTone;
  hint: string;
};

export const PASSWORD_STRENGTH_SEGMENTS = 4;

const EMPTY_HINT = "Use 8+ characters with a number and a symbol.";

function listToSentence(items: string[]) {
  if (items.length <= 1) return items[0] ?? "";
  if (items.length === 2) return `${items[0]} and ${items[1]}`;

  return `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;
}

/**
 * Pure scoring helper — no network, no validation, no side effects.
 * Length gates the result so a short but "complex" password never reads Strong.
 */
export function getPasswordStrength(password: string): PasswordStrengthResult {
  if (!password) {
    return { score: 0, label: "Too weak", tone: "neutral", hint: EMPTY_HINT };
  }

  const isLongEnough = password.length >= 8;
  const hasMixedCase = /[a-z]/.test(password) && /[A-Z]/.test(password);
  const hasNumber = /\d/.test(password);
  const hasSymbol = /[^A-Za-z0-9]/.test(password);

  let score = 0;
  if (isLongEnough) score += 1;
  if (hasMixedCase) score += 1;
  if (hasNumber) score += 1;
  if (hasSymbol) score += 1;

  // Short passwords can never rank above Weak, and under 10 characters
  // never rank above Good.
  if (!isLongEnough) {
    score = Math.min(score, 1);
  } else if (password.length < 10) {
    score = Math.min(score, 3);
  }

  const labels = ["Too weak", "Weak", "Fair", "Good", "Strong"] as const;
  const tones: PasswordStrengthTone[] = [
    "danger",
    "danger",
    "warning",
    "success",
    "success",
  ];

  const missing: string[] = [];
  if (!isLongEnough) missing.push("8+ characters");
  if (!hasMixedCase) missing.push("upper & lowercase");
  if (!hasNumber) missing.push("a number");
  if (!hasSymbol) missing.push("a symbol");

  return {
    score,
    label: labels[score],
    tone: tones[score],
    hint:
      missing.length > 0
        ? `Add ${listToSentence(missing)}.`
        : "Nice — this password looks strong.",
  };
}
