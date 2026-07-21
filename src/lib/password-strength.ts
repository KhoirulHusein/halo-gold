export interface PasswordStrength {
  score: 0 | 1 | 2 | 3 | 4;
  message: string;
  colorClass: string;
}

export const PASSWORD_CHECKS: { test: (p: string) => boolean; hint: string }[] = [
  { test: (p) => p.length >= 8, hint: "Tambah panjang password biar makin aman" },
  { test: (p) => /[a-z]/.test(p) && /[A-Z]/.test(p), hint: "Kombinasikan huruf besar dan kecil" },
  { test: (p) => /[0-9]/.test(p), hint: "Tambahkan angka" },
  { test: (p) => /[^a-zA-Z0-9]/.test(p), hint: "Tambahkan simbol seperti ! @ #" },
];

const LEVEL_COLORS = [
  "bg-destructive",
  "bg-destructive",
  "bg-amber-500",
  "bg-lime-500",
  "bg-emerald-500",
];

export function getPasswordStrength(password: string): PasswordStrength {
  const score = PASSWORD_CHECKS.reduce<number>(
    (total, check) => total + (check.test(password) ? 1 : 0),
    0
  ) as PasswordStrength["score"];

  const firstUnmet = PASSWORD_CHECKS.find((check) => !check.test(password));

  return {
    score,
    message: firstUnmet ? firstUnmet.hint : "Password sudah kuat",
    colorClass: LEVEL_COLORS[score],
  };
}
