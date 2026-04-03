/**
 * Minimal WebGPU demo: a clip-space triangle with per-vertex colors.
 * All GPU access happens inside this module's async entry; no top-level `navigator` use.
 */

const defaultShaderSource = `
struct VertexOutput {
  @builtin(position) clip_pos: vec4f,
  @location(0) color: vec4f,
}

@vertex
fn vs_main(@builtin(vertex_index) vertex_index: u32) -> VertexOutput {
  var positions = array<vec2f, 3>(
    vec2f(0.0, 0.5),
    vec2f(-0.5, -0.5),
    vec2f(0.5, -0.5)
  );
  var colors = array<vec4f, 3>(
    vec4f(0.9, 0.2, 0.25, 1.0),
    vec4f(0.2, 0.85, 0.35, 1.0),
    vec4f(0.25, 0.35, 0.95, 1.0)
  );
  var out: VertexOutput;
  out.clip_pos = vec4f(positions[vertex_index], 0.0, 1.0);
  out.color = colors[vertex_index];
  return out;
}

@fragment
fn fs_main(in: VertexOutput) -> @location(0) vec4f {
  return in.color;
}
`;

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
