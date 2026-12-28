import { describe, expect, it, vi } from "vitest";
import { theme } from "./theme";

// next/font is a compiler transform that only next build and next dev run.
vi.mock("next/font/google", () => ({
  Archivo: () => ({ className: "archivo", style: { fontFamily: "Archivo" } }),
}));

describe("the theme", () => {
  it("shows the hand over buttons and links, whatever the default of Mantine is", () => {
    expect(theme.cursorType).toBe("pointer");
  });
});
