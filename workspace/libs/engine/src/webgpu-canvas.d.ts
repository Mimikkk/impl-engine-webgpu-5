/** DOM lib types `getContext("webgpu")` as `RenderingContext`; narrow to `GPUCanvasContext`. */
interface HTMLCanvasElement {
  getContext(contextId: "webgpu", options?: GPUCanvasConfiguration): GPUCanvasContext | null;
}
