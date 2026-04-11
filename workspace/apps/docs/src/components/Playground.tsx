import { Sandpack, type SandpackFiles, type SandpackOptions } from "@codesandbox/sandpack-react";
import { memo, useMemo, type ReactNode } from "react";
import appTsxSource from "./App.tsx?raw";
import indexHtmlSource from "./index.html?raw";

export const Playground = memo(function Playground({ files }) {
  const options = useMemo(
    (): SandpackOptions => ({
      autoReload: true,
      editorHeight: 800,
      editorWidthPercentage: 60,
      showTabs: true,
      showLineNumbers: true,
      showConsole: true,
      autorun: true,
      visibleFiles: Object.keys(files),
      activeFile: "/App.tsx",
    }),
    [files],
  );

  const _files = useMemo(
    (): SandpackFiles => ({
      ...files,
      "/index.html": indexHtmlSource,
      "/App.tsx": appTsxSource,
    }),
    [files],
  );

  return (
    <div className="not-content">
      <Sandpack template="vite-react-ts" theme="auto" options={options} files={_files} />
    </div>
  );
}) as <TFiles extends SandpackFiles>(props: { files: TFiles }) => ReactNode;
