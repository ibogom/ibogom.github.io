import { useEffect, useRef } from 'react';

import { FRAGMENT_SHADER, VERTEX_SHADER } from '../lib/shaders';

import type { ShaderCanvasProps } from './types';

const MAX_DPR = 1.25;
/** Render at a fraction of CSS pixels; the image is soft by design, so this is invisible. */
const RENDER_SCALE = 0.5;

function compile(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    console.warn(gl.getShaderInfoLog(shader));
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

/** Fullscreen WebGL nebula. Loaded lazily; pauses when hidden or out of view. */
export default function ShaderCanvas({
  intensity = 1,
  interactive = true,
  onReady,
}: ShaderCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const gl = canvas.getContext('webgl', {
      antialias: false,
      alpha: false,
      depth: false,
      powerPreference: 'low-power',
      preserveDrawingBuffer: false,
    });
    if (!gl) return undefined;

    const vs = compile(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compile(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vs || !fs) return undefined;
    const program = gl.createProgram();
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    // `useProgram` is a WebGL call, not a React hook.
    // oxlint-disable-next-line react/hooks
    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const position = gl.getAttribLocation(program, 'position');
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

    const uResolution = gl.getUniformLocation(program, 'uResolution');
    const uMouse = gl.getUniformLocation(program, 'uMouse');
    const uTime = gl.getUniformLocation(program, 'uTime');
    const uScroll = gl.getUniformLocation(program, 'uScroll');
    const uIntensity = gl.getUniformLocation(program, 'uIntensity');

    const target = { x: 0.5, y: 0.5 };
    const mouse = { ...target };
    let scroll = 0;
    let frame = 0;
    let running = true;
    let visible = !document.hidden;
    let fade = 0;
    let darkFrameDrawn = false;
    const start = performance.now();

    function resize() {
      if (!canvas || !gl) return;
      const dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR) * RENDER_SCALE;
      canvas.width = Math.max(1, Math.round(window.innerWidth * dpr));
      canvas.height = Math.max(1, Math.round(window.innerHeight * dpr));
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(uResolution, canvas.width, canvas.height);
    }

    function onPointerMove(event: PointerEvent) {
      target.x = event.clientX / window.innerWidth;
      target.y = 1 - event.clientY / window.innerHeight;
    }

    function onScroll() {
      // Progress through the first screen only: the light belongs to the hero and is fully out
      // by the time content sections arrive, so it never sits behind body text.
      scroll = Math.min(1, Math.max(0, window.scrollY / window.innerHeight));
    }

    function onVisibility() {
      visible = !document.hidden;
      if (visible && running) frame = requestAnimationFrame(render);
    }

    function render(now: number) {
      if (!gl || !visible) return;
      // Critically damped follow gives the slow, weighty camera feel.
      mouse.x += (target.x - mouse.x) * 0.045;
      mouse.y += (target.y - mouse.y) * 0.045;
      fade = Math.min(1, fade + 0.02);
      gl.uniform2f(uMouse, mouse.x, mouse.y);
      gl.uniform1f(uTime, (now - start) / 1000);
      gl.uniform1f(uScroll, scroll);
      gl.uniform1f(uIntensity, intensity * fade);
      // Past the hero the frame is black: draw it once, then stop spending GPU until scroll back.
      if (scroll < 1 || !darkFrameDrawn) gl.drawArrays(gl.TRIANGLES, 0, 3);
      darkFrameDrawn = scroll >= 1;
      frame = requestAnimationFrame(render);
    }

    resize();
    onScroll();
    window.addEventListener('resize', resize);
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);
    if (interactive) window.addEventListener('pointermove', onPointerMove, { passive: true });
    frame = requestAnimationFrame(render);
    onReady?.();

    return () => {
      running = false;
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('pointermove', onPointerMove);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      gl.deleteBuffer(buffer);
    };
  }, [intensity, interactive, onReady]);

  return <canvas ref={canvasRef} aria-hidden="true" className="size-full" />;
}
