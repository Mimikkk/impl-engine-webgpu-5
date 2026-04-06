/**
 * Minimal WebGPU demo: a clip-space triangle with per-vertex colors.
 * All GPU access happens inside this module's async entry; no top-level `navigator` use.
 */
import defaultShaderSource from "./triangle-shader.wgsl?raw";

export type TriangleDemo = {
  destroy(): void;
};

export type CreateTriangleDemoOptions = {
  /** Full WGSL source for the render pipeline shader module. Defaults to the built-in triangle demo. */
  shaderSource?: string;
};

export async function createTriangleDemo(
  canvas: HTMLCanvasElement,
  options?: CreateTriangleDemoOptions,
): Promise<TriangleDemo> {
  const gpu = navigator.gpu;
  if (!gpu) {
    throw new Error("WebGPU is not available in this browser");
  }

  const adapter = await gpu.requestAdapter();
  if (!adapter) {
    throw new Error("No WebGPU adapter found");
  }

  const device = await adapter.requestDevice();
  const context = canvas.getContext("webgpu");
  if (!context) {
    throw new Error("Could not get WebGPU canvas context");
  }

  const presentationFormat = gpu.getPreferredCanvasFormat();
  const shaderModule = device.createShaderModule({
    code: options?.shaderSource ?? defaultShaderSource,
  });

  const pipeline = device.createRenderPipeline({
    layout: "auto",
    vertex: {
      module: shaderModule,
      entryPoint: "vs_main",
    },
    fragment: {
      module: shaderModule,
      entryPoint: "fs_main",
      targets: [{ format: presentationFormat }],
    },
    primitive: { topology: "triangle-list" },
  });

  let raf = 0;
  let stopped = false;

  const resize = () => {
    const dpr = globalThis.devicePixelRatio ?? 1;
    const w = Math.max(1, Math.floor(canvas.clientWidth * dpr));
    const h = Math.max(1, Math.floor(canvas.clientHeight * dpr));
    if (canvas.width !== w) canvas.width = w;
    if (canvas.height !== h) canvas.height = h;
    context.configure({
      device,
      format: presentationFormat,
      alphaMode: "premultiplied",
    });
  };

  const ro = new ResizeObserver(() => {
    resize();
  });
  ro.observe(canvas);
  resize();

  const frame = () => {
    if (stopped) return;
    const texture = context.getCurrentTexture();
    const encoder = device.createCommandEncoder();
    const pass = encoder.beginRenderPass({
      colorAttachments: [
        {
          view: texture.createView(),
          clearValue: { r: 0.04, g: 0.04, b: 0.06, a: 1 },
          loadOp: "clear",
          storeOp: "store",
        },
      ],
    });
    pass.setPipeline(pipeline);
    pass.draw(3);
    pass.end();
    device.queue.submit([encoder.finish()]);
    raf = requestAnimationFrame(frame);
  };

  raf = requestAnimationFrame(frame);

  return {
    destroy() {
      stopped = true;
      cancelAnimationFrame(raf);
      ro.disconnect();
      context.unconfigure();
    },
  };
}
