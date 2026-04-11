import { memo, useEffect, useRef, useState } from "react";
// @ts-expect-error - external module
import { main } from "./sample-code.ts";

export default memo(function App() {
  const ref = useRef<HTMLCanvasElement>(null);
  let [error, setError] = useState<string | null>(null);
  const hasError = !!error;

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;

    let alive = true;
    let demo: Awaited<ReturnType<typeof main>> | undefined;
    setError(null);

    void (async () => {
      try {
        const d = await main(canvas);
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
    <div className="w-full h-full bg-neutral-900">
      <div className="relative w-full h-full flex items-center justify-center p-2">
        <canvas ref={ref} className="grow w-full min-h-[400px]" />
        {hasError && (
          <div className="absolute inset-0 backdrop-blur-sm rounded-sm bg-neutral-900/50 flex items-center justify-center z-20">
            <div className="px-8 py-4 border border-rose-700 bg-rose-950/90 h-max w-max rounded-sm flex flex-col items-center justify-center gap-2">
              <h1 className="text-rose-400 text-lg font-bold">Error occurred:</h1>
              <pre className="text-rose-200 w-full text-xs">{error}.</pre>
            </div>
          </div>
        )}
      </div>
    </div>
  );
});
