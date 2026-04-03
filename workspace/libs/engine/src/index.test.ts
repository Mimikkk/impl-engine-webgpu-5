import { describe, expect, it } from "vitest";
import { engine } from "./index.js";

describe("engine", () => {
  it("exports foo", () => {
    expect(engine.foo).toBe("bar");
  });
});
