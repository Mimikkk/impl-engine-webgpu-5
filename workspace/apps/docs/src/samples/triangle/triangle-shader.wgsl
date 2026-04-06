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
