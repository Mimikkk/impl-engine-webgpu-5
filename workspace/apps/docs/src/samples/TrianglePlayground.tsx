import { Sandpack } from "@codesandbox/sandpack-react";
import triangleModuleSource from "../../../../libs/engine/src/triangle.ts?raw";

const appSource = `import { useEffect, useRef, useState } from "react";
import { createTriangleDemo } from "./triangle";

export default function App() {
  const ref = useRef<HTMLCanvasElement>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;

    let alive = true;
    let demo: Awaited<ReturnType<typeof createTriangleDemo>> | undefined;
    setError(null);

    void (async () => {
      try {
        const d = await createTriangleDemo(canvas);
        if (!alive) {
          d.destroy();
          return;
        }
        demo = d;
      } catch (e) {
        const message = e instanceof Error ? e.message : String(e);
        if (alive) setError(message);
      }
    })();

    return () => {
      alive = false;
      demo?.destroy();
    };
  }, []);

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        minHeight: 220,
        display: "flex",
        flexDirection: "column",
        background: "#0a0a0c",
      }}
    >
      <canvas
        ref={ref}
        style={{
          flex: 1,
          width: "100%",
          minHeight: 200,
          display: error ? "none" : "block",
        }}
      />
      {error ? (
        <pre
          style={{
            margin: 0,
            padding: "0.75rem",
            fontSize: "0.8rem",
            whiteSpace: "pre-wrap",
            color: "#f5d0d5",
            background: "#2a1518",
          }}
        >
          {error}
        </pre>
      ) : null}
    </div>
  );
}
`;

/** Sandpack repl: edit `triangle.ts` (WGSL + setup) and see the canvas refresh. */
export function TrianglePlayground() {
  return (
    <div className="not-content triangle-playground">
      <Sandpack
        template="react-ts"
        theme="dark"
        options={{
          autoReload: true,
          editorHeight: 800,
          editorWidthPercentage: 70,
          classes: {
            "sp-layout": "sp-layout-custom",
          },
          showTabs: true,
          showLineNumbers: true,
          activeFile: "/triangle.ts",
          visibleFiles: ["/triangle.ts", "/App.tsx"],
        }}
        files={{
          "/triangle.ts": triangleModuleSource,
          "/App.tsx": appSource,
        }}
      />
    </div>
  );
}
