"use client";

import { Eye, EyeOff } from "lucide-react";
import type { ReactNode } from "react";
import { useState } from "react";

import { Button } from "@/components/ui/button";

import { Field } from "./field";
import { PasswordStrength } from "./password-strength";

type PasswordFieldProps = {
  id: string;
  label: string;
  name?: string;
  placeholder?: string;
  autoComplete?: string;
  hint?: string;
  error?: string;
  labelAction?: ReactNode;
  /** Renders the live strength meter under the input. */
  showStrength?: boolean;
};

export function PasswordField({
  id,
  label,
  name,
  placeholder = "••••••••",
  autoComplete = "new-password",
  hint,
  error,
  labelAction,
  showStrength = false,
}: PasswordFieldProps) {
  const [visible, setVisible] = useState(false);
  const [value, setValue] = useState("");

  return (
    <div className="space-y-2.5">
      <Field
        id={id}
        name={name}
        label={label}
        hint={hint}
        error={error}
        labelAction={labelAction}
        type={visible ? "text" : "password"}
        placeholder={placeholder}
        autoComplete={autoComplete}
        value={value}
        onChange={(event) => setValue(event.target.value)}
        trailing={
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            aria-controls={id}
            aria-label={visible ? "Hide password" : "Show password"}
            aria-pressed={visible}
            onClick={() => setVisible((current) => !current)}
            className="absolute top-1/2 right-1.5 -translate-y-1/2 text-muted-foreground hover:bg-transparent hover:text-foreground"
          >
            {visible ? <EyeOff /> : <Eye />}
          </Button>
        }
      />

      {showStrength && <PasswordStrength password={value} />}
    </div>
  );
}
