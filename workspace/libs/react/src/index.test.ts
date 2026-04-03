import { describe, expect, it } from "vitest";
import { web } from "./index.js";

describe("web", () => {
  it("re-exports engine", () => {
    expect(web.engine).toBeDefined();
    expect(web.engine.foo).toBe("bar");
  });
});
