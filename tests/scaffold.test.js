import { describe, it, expect } from "vitest";
import { DEMOS } from "../vite.config.js";

describe("demo registry", () => {
  it("lists all ten demos with unique keys", () => {
    expect(DEMOS).toHaveLength(10);
    const keys = DEMOS.map((d) => d.key);
    expect(new Set(keys).size).toBe(10);
    expect(keys).toContain("baseline");
    expect(keys).toContain("tanstack");
    expect(keys).toContain("perspective");
    expect(keys).toContain("datatables");
    expect(keys).toContain("revogrid");
    expect(keys).toContain("infinite");
  });

  it("gives every demo a react flag", () => {
    for (const d of DEMOS) expect(typeof d.react).toBe("boolean");
    expect(DEMOS.find((d) => d.key === "tanstack").react).toBe(true);
    expect(DEMOS.find((d) => d.key === "tabulator").react).toBe(false);
  });
});
