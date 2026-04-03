import { describe, expect, it } from "vitest";
import { engine } from "./index.js";

describe("engine-react", () => {
  it("re-exports engine metadata", () => {
    expect(engine.name).toBe("@nimir/engine-core");
  });
});
