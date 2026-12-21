(() => {
  const canvas = document.getElementById("heroShader");
  if (!canvas) return;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (reducedMotion.matches) return;

  const gl = canvas.getContext("webgl2", {
    alpha: true,
    antialias: false,
    depth: false,
    stencil: false,
    powerPreference: "low-power"
  });
  if (!gl) return;

  const vsSrc = `#version 300 es
    in vec2 a_pos;
    out vec2 v_uv;
    void main() {
      v_uv = a_pos * 0.5 + 0.5;
      gl_Position = vec4(a_pos, 0.0, 1.0);
    }`;

  const fsSrc = `#version 300 es
    precision mediump float;
    in vec2 v_uv;
    out vec4 outColor;
    uniform vec2 u_res;
    uniform float u_time;
    uniform vec2 u_mouse;
    uniform float u_light;

    float hash(vec2 p) {
      return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
    }

    float noise(vec2 p) {
      vec2 i = floor(p);
      vec2 f = fract(p);
      vec2 u = f * f * (3.0 - 2.0 * f);
      return mix(
        mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
        mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
        u.y
      );
    }

    float fbm(vec2 p) {
      float v = 0.0;
      float a = 0.5;
      mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
      for (int i = 0; i < 3; i++) {
        v += a * noise(p);
        p = rot * p * 2.02;
        a *= 0.5;
      }
      return v;
    }

    void main() {
      vec2 uv = gl_FragCoord.xy / u_res;
      float aspect = u_res.x / max(u_res.y, 1.0);
      vec2 p = vec2((uv.x - 0.5) * aspect, uv.y - 0.5);
      vec2 m = vec2((u_mouse.x - 0.5) * aspect, (1.0 - u_mouse.y) - 0.5);

      float dMouse = length(p - m);
      float pull = exp(-dMouse * 2.6) * 0.22;
      vec2 warped = p * 2.1 + vec2(u_time * 0.07, -u_time * 0.04) - normalize(p - m + 0.0001) * pull;

      float field = fbm(warped + fbm(warped * 0.75 + u_time * 0.05));
      float lines = abs(fract(field * 7.5) - 0.5);
      float contour = 1.0 - smoothstep(0.0, 0.055, lines);

      // Soft vignette so edges dissolve cleanly
      float edge = smoothstep(0.95, 0.22, length((uv - 0.5) * vec2(1.15, 1.35)));
      float alpha = contour * edge * (u_light > 0.5 ? 0.14 : 0.20) + pull * edge * (u_light > 0.5 ? 0.10 : 0.16);

      vec3 accent = mix(vec3(0.078, 0.722, 0.651), vec3(0.059, 0.463, 0.431), u_light);
      outColor = vec4(accent, clamp(alpha, 0.0, 0.45));
    }`;

  function compile(type, src) {
    const sh = gl.createShader(type);
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
      gl.deleteShader(sh);
      return null;
    }
    return sh;
  }

  const vs = compile(gl.VERTEX_SHADER, vsSrc);
  const fs = compile(gl.FRAGMENT_SHADER, fsSrc);
  if (!vs || !fs) return;

  const prog = gl.createProgram();
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;

  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
    gl.STATIC_DRAW
  );

  const posLoc = gl.getAttribLocation(prog, "a_pos");
  const resLoc = gl.getUniformLocation(prog, "u_res");
  const timeLoc = gl.getUniformLocation(prog, "u_time");
  const mouseLoc = gl.getUniformLocation(prog, "u_mouse");
  const lightLoc = gl.getUniformLocation(prog, "u_light");

  let mx = 0.65;
  let my = 0.4;
  let tx = mx;
  let ty = my;
  let running = true;
  let rafId = 0;
  const start = performance.now();

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const w = Math.max(1, Math.floor(canvas.clientWidth * dpr));
    const h = Math.max(1, Math.floor(canvas.clientHeight * dpr));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
      gl.viewport(0, 0, w, h);
    }
  }

  resize();
  window.addEventListener("resize", resize, { passive: true });

  const hero = canvas.closest(".hero") || document.body;
  hero.addEventListener("pointermove", (e) => {
    const r = canvas.getBoundingClientRect();
    if (r.width > 0 && r.height > 0) {
      tx = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
      ty = Math.min(1, Math.max(0, (e.clientY - r.top) / r.height));
    }
  }, { passive: true });

  function render(now) {
    if (!running) return;
    mx += (tx - mx) * 0.06;
    my += (ty - my) * 0.06;

    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.useProgram(prog);
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);
    gl.uniform2f(resLoc, canvas.width, canvas.height);
    gl.uniform1f(timeLoc, (now - start) * 0.001);
    gl.uniform2f(mouseLoc, mx, my);
    gl.uniform1f(lightLoc, document.documentElement.getAttribute("data-theme") === "light" ? 1.0 : 0.0);
    gl.drawArrays(gl.TRIANGLES, 0, 6);

    rafId = requestAnimationFrame(render);
  }

  function setRunning(next) {
    if (next === running) return;
    running = next;
    if (running) {
      resize();
      rafId = requestAnimationFrame(render);
    } else {
      cancelAnimationFrame(rafId);
    }
  }

  if ("IntersectionObserver" in window) {
    const obs = new IntersectionObserver((entries) => {
      const visible = entries.some((e) => e.isIntersecting);
      setRunning(visible && !document.hidden);
    });
    obs.observe(hero);
  }

  document.addEventListener("visibilitychange", () => {
    setRunning(!document.hidden);
  });

  canvas.classList.add("ready");
  rafId = requestAnimationFrame(render);
})();
