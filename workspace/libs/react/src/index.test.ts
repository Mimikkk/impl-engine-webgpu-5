import { describe, expect, it } from "vitest";
import { TriangleCanvas, engine } from "./index.js";

describe("engine-react", () => {
  it("re-exports engine metadata", () => {
    expect(engine.name).toBe("@nimir/engine-core");
  });

  it("exports TriangleCanvas", () => {
    expect(typeof TriangleCanvas).toBe("function");
  });
});
