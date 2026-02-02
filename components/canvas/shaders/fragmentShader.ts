export const fragmentShader = `
  uniform float uTime;
  uniform vec2 uMouse;
  uniform vec3 uColor1;
  uniform vec3 uColor2;
  uniform vec3 uAccent;
  
  varying vec2 vUv;
  varying vec3 vPosition;

  // Simplex 2D noise
  vec3 permute(vec3 x) { return mod(((x*34.0)+1.0)*x, 289.0); }
  float snoise(vec2 v){
    const vec4 C = vec4(0.211324865405187, 0.366025403784439,
             -0.577350269189626, 0.024390243902439);
    vec2 i  = floor(v + dot(v, C.yy) );
    vec2 x0 = v -   i + dot(i, C.xx);
    vec2 i1;
    i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
    vec4 x12 = x0.xyxy + C.xxzz;
    x12.xy -= i1;
    i = mod(i, 289.0);
    vec3 p = permute( permute( i.y + vec3(0.0, i1.y, 1.0 ))
    + i.x + vec3(0.0, i1.x, 1.0 ));
    vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy), dot(x12.zw,x12.zw)), 0.0);
    m = m*m ;
    m = m*m ;
    vec3 x = 2.0 * fract(p * C.www) - 1.0;
    vec3 h = abs(x) - 0.5;
    vec3 ox = floor(x + 0.5);
    vec3 a0 = x - ox;
    m *= 1.79284291400159 - 0.85373472095314 * ( a0*a0 + h*h );
    vec3 g;
    g.x  = a0.x  * x0.x  + h.x  * x0.y;
    g.yz = a0.yz * x12.xz + h.yz * x12.yw;
    return 130.0 * dot(m, g);
  }

  void main() {
    vec2 uv = vUv;
    vec2 mouse = uMouse * 0.05;
    
    // Create a sense of architectural perspective
    vec2 perspectiveUv = uv + mouse * (1.0 - distance(uv, vec2(0.5)));
    
    // Soft environmental light "Golden Hour"
    float ambientNoise = snoise(perspectiveUv * 0.5 + uTime * 0.02);
    
    // Architectural Grid - reminiscent of floor plans or light hitting window panes
    float gridWidth = 0.002;
    float gridScale = 5.0;
    vec2 gridLines = smoothstep(1.0 - gridWidth, 1.0, fract(perspectiveUv * gridScale + ambientNoise * 0.05));
    float grid = max(gridLines.x, gridLines.y);
    
    // Volumetric "dust" or light particles
    float particles = snoise(perspectiveUv * 20.0 + uTime * 0.05) * 0.5 + 0.5;
    particles = pow(particles, 10.0) * 0.3;
    
    // Layered color for depth
    vec3 color = mix(uColor1, uColor2, ambientNoise * 0.5 + 0.5);
    color = mix(color, uAccent, particles);
    
    // Add grid with a subtle glow
    color += uAccent * grid * 0.5;
    
    // Spatial vignette for depth
    float dist = distance(uv, vec2(0.5));
    color *= 1.2 - dist * 0.7;
    
    gl_FragColor = vec4(color, 1.0);
  }
`;
