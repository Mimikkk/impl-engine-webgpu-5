import { describe, expect, it } from "vitest";
import { createTriangleDemo, engine } from "./index.js";

describe("engine", () => {
  it("exports metadata", () => {
    expect(engine.name).toBe("@nimir/engine-core");
    expect(engine.version).toBe("0.0.0");
  });

  it("exports createTriangleDemo", () => {
    expect(typeof createTriangleDemo).toBe("function");
  });
});
