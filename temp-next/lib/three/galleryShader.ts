export const galleryVertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uHover;
  varying vec2 vUv;

  void main() {
    vUv = uv;
    vec3 pos = position;

    // Subtle cylindrical curvature for spatial gallery feel
    float curve = sin(uv.x * 3.14159265) * 0.12;
    pos.z += curve;

    // Gentle GLSL wave distortion on hover/focus
    float wave = sin(uv.x * 6.0 + uTime * 2.4) * cos(uv.y * 4.0 + uTime * 1.8);
    pos.z += wave * 0.035 * uHover;

    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

export const galleryFragmentShader = /* glsl */ `
  uniform sampler2D uTexture;
  uniform float uHover;
  uniform float uActive;
  varying vec2 vUv;

  void main() {
    // Subtle chromatic aberration on hover
    float shift = 0.004 * uHover;
    float r = texture2D(uTexture, vUv + vec2(shift, 0.0)).r;
    float g = texture2D(uTexture, vUv).g;
    float b = texture2D(uTexture, vUv - vec2(shift, 0.0)).b;

    vec3 color = vec3(r, g, b);

    // Subtle dimming when not active in gallery
    float brightness = mix(0.62, 1.04, max(uActive, uHover));
    color *= brightness;

    // Signal vermilion hairline border when active
    float edgeX = min(vUv.x, 1.0 - vUv.x);
    float edgeY = min(vUv.y, 1.0 - vUv.y);
    float border = 1.0 - smoothstep(0.0, 0.012, min(edgeX, edgeY));
    color = mix(color, vec3(1.0, 0.302, 0.18), border * uActive * 0.85);

    gl_FragColor = vec4(color, 1.0);
  }
`;
