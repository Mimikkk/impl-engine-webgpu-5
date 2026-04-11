import { memo } from "react";
import { Playground } from "../../components/Playground";
import sampleCodeSource from "./sample-code.ts?raw";
import sampleShaderSource from "./triangle-shader.wgsl?raw";

export const TriangleSample = memo(function TriangleSample() {
  return (
    <Playground
      files={{
        "/triangle-shader.wgsl": sampleShaderSource,
        "/sample-code.ts": sampleCodeSource,
      }}
    />
  );
});
