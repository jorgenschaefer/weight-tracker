import { describe, expect, it, vi } from "vitest";
import { theme } from "./theme";

// next/font is a compiler transform that only next build and next dev run.
vi.mock("next/font/google", () => ({
  Archivo: () => ({ className: "archivo", style: { fontFamily: "Archivo" } }),
}));

describe("the theme", () => {
  it("shows the hand over buttons and links, which Mantine 9.8 no longer does by itself", () => {
    expect(theme.cursorType).toBe("pointer");
  });
});
