import { describe, it, expect } from "vitest";
import { add } from "./add";

describe("add", () => {
  it("1 + 2 = 3", () => {
    expect(add(1, 2)).toBe(3);
  });

  it("-1 + 1 = 0", () => {
    expect(add(-1, 1)).toBe(0);
  });
});
