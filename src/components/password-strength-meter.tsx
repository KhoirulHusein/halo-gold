import { getPasswordStrength } from "@/lib/password-strength";

export function PasswordStrengthMeter({ password }: { password: string }) {
  if (!password) return null;

  const strength = getPasswordStrength(password);

  return (
    <div className="space-y-1.5">
      <div className="flex gap-1">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="h-1 flex-1 rounded-full bg-muted">
            <div
              className={`h-full rounded-full transition-all ${
                i < strength.score ? strength.colorClass : ""
              }`}
              style={{ width: i < strength.score ? "100%" : "0%" }}
            />
          </div>
        ))}
      </div>
      <p className="text-xs text-muted-foreground">{strength.message}</p>
    </div>
  );
}
