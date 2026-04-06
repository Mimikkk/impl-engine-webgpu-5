import { Sandpack } from "@codesandbox/sandpack-react";
import appSource from "./triangle-app.tsx?raw";
import triangleSource from "./triangle-code.ts?raw";
import triangleShaderSource from "./triangle-shader.wgsl?raw";

export function TrianglePlayground() {
  return (
    <div className="not-content no-margins triangle-playground">
      <Sandpack
        template="vite-react-ts"
        theme="dark"
        options={{
          autoReload: true,
          editorHeight: 800,
          editorWidthPercentage: 70,
          showTabs: true,
          showLineNumbers: true,
          showConsole: true,
          autorun: true,
          activeFile: "/triangle-code.ts",
          visibleFiles: ["/triangle-code.ts", "/App.tsx", "/triangle-shader.wgsl"],
        }}
        files={{
          "/triangle-shader.wgsl": triangleShaderSource,
          "/triangle-code.ts": triangleSource,
          "/App.tsx": appSource,
        }}
      />
    </div>
  );
}
