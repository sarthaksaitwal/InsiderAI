import { useEffect, useRef } from 'react';

const LAYER_VARS = ['--color-research', '--color-consultancy', '--color-saas', '--color-content'];
const SCATTERED = { x: 0.5, y: -0.95 };
const MAX_POINTS = 2600;

function buildPoints(word, width, height, fontFamily) {
  const fontSize = Math.min((width * 0.88) / (word.length * 0.52), height * 0.78);
  const canvas = document.createElement('canvas');
  canvas.width = Math.ceil(width);
  canvas.height = Math.ceil(height);
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  ctx.font = `600 ${fontSize}px ${fontFamily}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.letterSpacing = `${-fontSize * 0.03}px`;
  ctx.fillText(word, width / 2, height / 2);
  const { data } = ctx.getImageData(0, 0, canvas.width, canvas.height);

  let step = Math.max(3, Math.round(fontSize / 34));
  let samples = [];
  for (let attempt = 0; attempt < 4; attempt += 1) {
    samples = [];
    for (let y = 0; y < canvas.height; y += step) {
      for (let x = 0; x < canvas.width; x += step) {
        if (data[(y * canvas.width + x) * 4 + 3] > 140) samples.push(x, y);
      }
    }
    if (samples.length / 2 <= MAX_POINTS) break;
    step += 1;
  }

  const focal = width * 1.4;
  const depth = width * 0.2;
  const count = samples.length / 2;
  // Typed arrays keep the per-frame loop allocation-free.
  const px = new Float32Array(count);
  const py = new Float32Array(count);
  const pz = new Float32Array(count);
  const layer = new Uint8Array(count);

  for (let i = 0; i < count; i += 1) {
    const tx = samples[i * 2] - width / 2;
    const ty = samples[i * 2 + 1] - height / 2;
    const l = Math.floor(Math.random() * 4);
    const z = (l - 1.5) * depth + (Math.random() - 0.5) * depth * 0.6;
    // Pre-scale so the front view lands exactly on the sampled glyph.
    const k = (focal + z) / focal;
    px[i] = tx * k;
    py[i] = ty * k;
    pz[i] = z;
    layer[i] = l;
  }

  // Sort by layer so each colour is drawn in one batch.
  const order = Array.from({ length: count }, (_, i) => i).sort((a, b) => layer[a] - layer[b]);
  const sorted = { x: new Float32Array(count), y: new Float32Array(count), z: new Float32Array(count), layer: new Uint8Array(count) };
  order.forEach((from, to) => {
    sorted.x[to] = px[from];
    sorted.y[to] = py[from];
    sorted.z[to] = pz[from];
    sorted.layer[to] = layer[from];
  });

  return { ...sorted, count, focal, dot: Math.max(1.3, step * 0.5) };
}

/**
 * Four depth layers — one per pillar — that only read as one word when seen
 * from the right angle. Pointer position (or the toggle) shifts the viewpoint.
 */
export default function PerspectiveField({ word = 'insiderAI', scattered, reducedMotion, className }) {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);
  const apiRef = useRef(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const styles = getComputedStyle(document.documentElement);
    const colors = LAYER_VARS.map((v) => styles.getPropertyValue(v).trim());
    const fontFamily = styles.getPropertyValue('--font-display').trim();

    let width = 0;
    let height = 0;
    let points = null;
    let frame = 0;
    let lastTime = 0;
    let disposed = false;

    const rot = { x: reducedMotion ? 0 : SCATTERED.x, y: reducedMotion ? 0 : SCATTERED.y };
    const base = { x: 0, y: 0 };
    const pointer = { x: 0, y: 0, active: false };
    const intro = { start: 0, duration: 2400, delay: 250, done: reducedMotion };

    const draw = () => {
      if (!points) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const cy = Math.cos(rot.y);
      const sy = Math.sin(rot.y);
      const cx = Math.cos(rot.x);
      const sx = Math.sin(rot.x);
      const { focal, dot, count } = points;
      const hw = width / 2;
      const hh = height / 2;
      let current = -1;

      for (let i = 0; i < count; i += 1) {
        if (points.layer[i] !== current) {
          current = points.layer[i];
          ctx.fillStyle = colors[current];
        }
        const x = points.x[i];
        const y = points.y[i];
        const z = points.z[i];
        const x1 = x * cy + z * sy;
        const z1 = -x * sy + z * cy;
        const y1 = y * cx - z1 * sx;
        const z2 = y * sx + z1 * cx;
        const p = focal / (focal + z2);
        const s = dot * p;
        ctx.fillRect(hw + x1 * p - s / 2, hh + y1 * p - s / 2, s, s);
      }
    };

    const targetFor = () => ({
      x: base.x + (pointer.active ? pointer.y * -0.55 : 0),
      y: base.y + (pointer.active ? pointer.x * 1.1 : 0),
    });

    const tick = (time) => {
      frame = 0;
      const dt = lastTime ? Math.min(time - lastTime, 64) : 16.67;
      lastTime = time;

      if (!intro.done) {
        if (!intro.start) intro.start = time + intro.delay;
        const t = Math.max(0, Math.min(1, (time - intro.start) / intro.duration));
        const eased = 1 - (1 - t) ** 4;
        rot.x = SCATTERED.x * (1 - eased);
        rot.y = SCATTERED.y * (1 - eased);
        if (t >= 1) intro.done = true;
        draw();
        frame = requestAnimationFrame(tick);
        return;
      }

      const target = targetFor();
      const k = 1 - (1 - 0.075) ** (dt / 16.67);
      rot.x += (target.x - rot.x) * k;
      rot.y += (target.y - rot.y) * k;
      draw();

      if (Math.abs(target.x - rot.x) > 0.0004 || Math.abs(target.y - rot.y) > 0.0004) {
        frame = requestAnimationFrame(tick);
      } else {
        lastTime = 0;
      }
    };

    const wake = () => {
      if (!frame && !disposed) frame = requestAnimationFrame(tick);
    };

    const resize = async () => {
      const rect = wrap.getBoundingClientRect();
      if (rect.width < 10) return;
      width = rect.width;
      height = rect.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      try {
        await document.fonts.load(`600 64px ${fontFamily}`);
      } catch {
        /* fall back to whatever font is available */
      }
      if (disposed) return;
      points = buildPoints(word, width, height, fontFamily);
      draw();
      wake();
    };

    let resizeTimer = 0;
    const observer = new ResizeObserver(() => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(resize, 120);
    });
    observer.observe(wrap);
    resize();

    const onPointerMove = (event) => {
      if (reducedMotion || !intro.done) return;
      const rect = wrap.getBoundingClientRect();
      pointer.x = (event.clientX - rect.left) / rect.width - 0.5;
      pointer.y = (event.clientY - rect.top) / rect.height - 0.5;
      pointer.active = true;
      wake();
    };
    const onPointerLeave = () => {
      pointer.active = false;
      wake();
    };

    wrap.addEventListener('pointermove', onPointerMove);
    wrap.addEventListener('pointerleave', onPointerLeave);
    wrap.addEventListener('pointercancel', onPointerLeave);

    apiRef.current = {
      setScattered(value) {
        intro.done = true;
        base.x = value ? SCATTERED.x : 0;
        base.y = value ? SCATTERED.y : 0;
        if (reducedMotion) {
          rot.x = base.x;
          rot.y = base.y;
          draw();
          return;
        }
        wake();
      },
    };

    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      clearTimeout(resizeTimer);
      observer.disconnect();
      wrap.removeEventListener('pointermove', onPointerMove);
      wrap.removeEventListener('pointerleave', onPointerLeave);
      wrap.removeEventListener('pointercancel', onPointerLeave);
    };
  }, [word, reducedMotion]);

  const previousScattered = useRef(scattered);
  useEffect(() => {
    if (previousScattered.current === scattered) return;
    previousScattered.current = scattered;
    apiRef.current?.setScattered(scattered);
  }, [scattered]);

  return (
    <div ref={wrapRef} className={className} style={{ touchAction: 'pan-y' }} aria-hidden="true">
      <canvas ref={canvasRef} className="block size-full" />
    </div>
  );
}
