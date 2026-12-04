import { describe, expect, it } from "vitest";
import { oauthReturnPath } from "@/lib/oauth-return-path";

describe("OAuth return path validation", () => {
  it("preserves a safe local path, query and fragment", () => {
    expect(oauthReturnPath("/courses?view=full#chapter-2")).toBe("/courses?view=full#chapter-2");
  });

  it("rejects external destinations", () => {
    expect(oauthReturnPath("//outside.example/path")).toBe("/");
    expect(oauthReturnPath("https://outside.example/path")).toBe("/");
  });

  it("rejects backslashes and control characters", () => {
    expect(oauthReturnPath("/\\outside.example/path")).toBe("/");
    expect(oauthReturnPath(`/path${String.fromCharCode(1)}`)).toBe("/");
  });
});