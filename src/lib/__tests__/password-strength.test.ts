import { describe, expect, it } from "vitest";
import { getPasswordStrength } from "../password-strength";

describe("getPasswordStrength", () => {
  it("scores an empty password as 0", () => {
    expect(getPasswordStrength("").score).toBe(0);
  });

  it("scores a short lowercase-only password low", () => {
    expect(getPasswordStrength("abc").score).toBe(0);
  });

  it("scores a password meeting all rules as 4", () => {
    const result = getPasswordStrength("Abcdef1!");
    expect(result.score).toBe(4);
    expect(result.message).toBe("Password sudah kuat");
  });

  it("hints at the first unmet rule", () => {
    expect(getPasswordStrength("short").message).toBe(
      "Tambah panjang password biar makin aman"
    );
  });
});
