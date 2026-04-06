import { useEffect, useRef, useState } from "react";
import { createTriangleDemo } from "./triangle-code";

export type TriangleCanvasProps = {
  className?: string;
  width?: number;
  height?: number;
  /** When set, replaces the built-in WGSL; updates reinitialize WebGPU. */
  shaderSource?: string;
};

/**
 * Hosts the WebGPU triangle primer on a canvas. Must run only in the browser
 * (e.g. Astro `client:only="react"`).
 */
export function TriangleCanvas({
  className,
  width = 640,
  height = 400,
  shaderSource,
}: TriangleCanvasProps) {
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
        const d = await createTriangleDemo(canvas, shaderSource ? { shaderSource } : undefined);
        if (!alive) {
          d.destroy();
          return;
        }
        demo = d;
      } catch (e) {
        const message = e instanceof Error ? e.message : String(e);
        console.error("[TriangleCanvas] WebGPU init failed:", e);
        if (alive) setError(message);
      }
    })();

    return () => {
      alive = false;
      demo?.destroy();
    };
  }, [shaderSource, width, height]);

  return (
    <div
      className={className}
      style={{ borderRadius: 6, overflow: "hidden", maxWidth: `${width}px` }}
    >
      <canvas
        ref={ref}
        width={width}
        height={height}
        style={{
          display: error ? "none" : "block",
          width: "100%",
          aspectRatio: `${width} / ${height}`,
          borderRadius: 6,
          background: "#0a0a0c",
        }}
      />
      {error ? (
        <div
          role="alert"
          style={{
            padding: "1rem 1.25rem",
            borderRadius: 6,
            background: "#2a1518",
            color: "#f5d0d5",
            fontFamily: "system-ui, sans-serif",
            fontSize: "0.9rem",
            lineHeight: 1.45,
          }}
        >
          <strong style={{ display: "block", marginBottom: "0.35em" }}>
            WebGPU demo could not start
          </strong>
          {error}
        </div>
      ) : null}
    </div>
  );
}
