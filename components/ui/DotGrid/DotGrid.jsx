'use client';
import { useRef, useEffect, useCallback, useMemo } from 'react';
import { gsap } from 'gsap';
import { InertiaPlugin } from 'gsap/InertiaPlugin';

import './DotGrid.css';

gsap.registerPlugin(InertiaPlugin);

const MOBILE_QUERY = '(max-width: 768px)';

const throttle = (func, limit) => {
  let lastCall = 0;
  return function (...args) {
    const now = performance.now();
    if (now - lastCall >= limit) {
      lastCall = now;
      func.apply(this, args);
    }
  };
};

function hexToRgb(hex) {
  const m = hex.match(/^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i);
  if (!m) return { r: 0, g: 0, b: 0 };
  return {
    r: parseInt(m[1], 16),
    g: parseInt(m[2], 16),
    b: parseInt(m[3], 16)
  };
}

const DotGrid = ({
  dotSize = 16,
  gap = 32,
  baseColor = '#5227FF',
  activeColor = '#5227FF',
  proximity = 150,
  speedTrigger = 100,
  shockRadius = 250,
  shockStrength = 5,
  maxSpeed = 5000,
  resistance = 750,
  returnDuration = 1.5,
  className = '',
  style
}) => {
  const wrapperRef = useRef(null);
  const canvasRef = useRef(null);
  const dotsRef = useRef([]);
  const pointerRef = useRef({
    x: -9999,
    y: -9999,
    vx: 0,
    vy: 0,
    speed: 0,
    lastTime: 0,
    lastX: 0,
    lastY: 0
  });
  const hoveringRef = useRef(false);
  const loopingRef = useRef(false);
  const rafRef = useRef(0);
  const activeTweensRef = useRef(0);
  const drawRef = useRef(() => {});

  const baseRgb = useMemo(() => hexToRgb(baseColor), [baseColor]);
  const activeRgb = useMemo(() => hexToRgb(activeColor), [activeColor]);

  const circlePath = useMemo(() => {
    if (typeof window === 'undefined' || !window.Path2D) return null;

    const p = new window.Path2D();
    p.arc(0, 0, dotSize / 2, 0, Math.PI * 2);
    return p;
  }, [dotSize]);

  const buildGrid = useCallback(() => {
    const wrap = wrapperRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;

    const { width, height } = wrap.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;

    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    const ctx = canvas.getContext('2d');
    if (ctx) ctx.scale(dpr, dpr);

    const cols = Math.floor((width + gap) / (dotSize + gap));
    const rows = Math.floor((height + gap) / (dotSize + gap));
    const cell = dotSize + gap;

    const gridW = cell * cols - gap;
    const gridH = cell * rows - gap;

    const extraX = width - gridW;
    const extraY = height - gridH;

    const startX = extraX / 2 + dotSize / 2;
    const startY = extraY / 2 + dotSize / 2;

    const dots = [];
    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < cols; x++) {
        const cx = startX + x * cell;
        const cy = startY + y * cell;
        dots.push({ cx, cy, xOffset: 0, yOffset: 0, _inertiaApplied: false });
      }
    }
    dotsRef.current = dots;
  }, [dotSize, gap]);

  const draw = useCallback(() => {
    if (!circlePath) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const proxSq = proximity * proximity;
    const { x: px, y: py } = pointerRef.current;

    for (const dot of dotsRef.current) {
      const ox = dot.cx + dot.xOffset;
      const oy = dot.cy + dot.yOffset;
      const dx = dot.cx - px;
      const dy = dot.cy - py;
      const dsq = dx * dx + dy * dy;

      let fill = baseColor;
      if (dsq <= proxSq) {
        const dist = Math.sqrt(dsq);
        const t = 1 - dist / proximity;
        const r = Math.round(baseRgb.r + (activeRgb.r - baseRgb.r) * t);
        const g = Math.round(baseRgb.g + (activeRgb.g - baseRgb.g) * t);
        const b = Math.round(baseRgb.b + (activeRgb.b - baseRgb.b) * t);
        fill = `rgb(${r},${g},${b})`;
      }

      ctx.save();
      ctx.translate(ox, oy);
      ctx.fillStyle = fill;
      ctx.fill(circlePath);
      ctx.restore();
    }
  }, [proximity, baseColor, activeRgb, baseRgb, circlePath]);

  useEffect(() => {
    drawRef.current = draw;
    draw();
  }, [draw]);

  const startLoop = useCallback(() => {
    if (loopingRef.current) return;
    loopingRef.current = true;

    const tick = () => {
      drawRef.current();
      if (!loopingRef.current) return;
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
  }, []);

  const stopLoopIfIdle = useCallback(() => {
    if (hoveringRef.current || activeTweensRef.current > 0) return;
    loopingRef.current = false;
    cancelAnimationFrame(rafRef.current);
    drawRef.current();
  }, []);

  const animateDot = useCallback((dot, pushX, pushY) => {
    activeTweensRef.current += 1;
    startLoop();
    gsap.killTweensOf(dot);
    gsap.to(dot, {
      inertia: { xOffset: pushX, yOffset: pushY, resistance },
      onComplete: () => {
        gsap.to(dot, {
          xOffset: 0,
          yOffset: 0,
          duration: returnDuration,
          ease: 'elastic.out(1,0.75)',
          onComplete: () => {
            activeTweensRef.current = Math.max(0, activeTweensRef.current - 1);
            stopLoopIfIdle();
          },
          onInterrupt: () => {
            activeTweensRef.current = Math.max(0, activeTweensRef.current - 1);
            stopLoopIfIdle();
          }
        });
        dot._inertiaApplied = false;
      },
      onInterrupt: () => {
        activeTweensRef.current = Math.max(0, activeTweensRef.current - 1);
        stopLoopIfIdle();
      }
    });
  }, [resistance, returnDuration, startLoop, stopLoopIfIdle]);

  useEffect(() => {
    const rebuild = () => {
      buildGrid();
      drawRef.current();
    };

    rebuild();
    let ro = null;
    if ('ResizeObserver' in window) {
      ro = new ResizeObserver(rebuild);
      wrapperRef.current && ro.observe(wrapperRef.current);
    } else {
      window.addEventListener('resize', rebuild);
    }
    return () => {
      if (ro) ro.disconnect();
      else window.removeEventListener('resize', rebuild);
    };
  }, [buildGrid]);

  useEffect(() => {
    const media = window.matchMedia(MOBILE_QUERY);
    const section = wrapperRef.current?.closest('#hero') || wrapperRef.current;

    const resetPointer = () => {
      pointerRef.current.x = -9999;
      pointerRef.current.y = -9999;
      pointerRef.current.speed = 0;
    };

    const onMove = e => {
      const canvas = canvasRef.current;
      if (!canvas) return;

      const now = performance.now();
      const pr = pointerRef.current;
      const dt = pr.lastTime ? now - pr.lastTime : 16;
      const dx = e.clientX - pr.lastX;
      const dy = e.clientY - pr.lastY;
      let vx = (dx / dt) * 1000;
      let vy = (dy / dt) * 1000;
      let speed = Math.hypot(vx, vy);
      if (speed > maxSpeed) {
        const scale = maxSpeed / speed;
        vx *= scale;
        vy *= scale;
        speed = maxSpeed;
      }
      pr.lastTime = now;
      pr.lastX = e.clientX;
      pr.lastY = e.clientY;
      pr.vx = vx;
      pr.vy = vy;
      pr.speed = speed;

      const rect = canvas.getBoundingClientRect();
      pr.x = e.clientX - rect.left;
      pr.y = e.clientY - rect.top;

      for (const dot of dotsRef.current) {
        const dist = Math.hypot(dot.cx - pr.x, dot.cy - pr.y);
        if (speed > speedTrigger && dist < proximity && !dot._inertiaApplied) {
          dot._inertiaApplied = true;
          const pushX = dot.cx - pr.x + vx * 0.005;
          const pushY = dot.cy - pr.y + vy * 0.005;
          animateDot(dot, pushX, pushY);
        }
      }
    };

    const onEnter = () => {
      hoveringRef.current = true;
      startLoop();
    };

    const onLeave = () => {
      hoveringRef.current = false;
      resetPointer();
      stopLoopIfIdle();
    };

    const onClick = e => {
      const canvas = canvasRef.current;
      if (!canvas) return;

      const rect = canvas.getBoundingClientRect();
      const cx = e.clientX - rect.left;
      const cy = e.clientY - rect.top;
      for (const dot of dotsRef.current) {
        const dist = Math.hypot(dot.cx - cx, dot.cy - cy);
        if (dist < shockRadius && !dot._inertiaApplied) {
          dot._inertiaApplied = true;
          const falloff = Math.max(0, 1 - dist / shockRadius);
          const pushX = (dot.cx - cx) * shockStrength * falloff;
          const pushY = (dot.cy - cy) * shockStrength * falloff;
          animateDot(dot, pushX, pushY);
        }
      }
    };

    const throttledMove = throttle(onMove, 50);

    const bindHover = () => {
      if (!section || media.matches) return;
      section.addEventListener('mouseenter', onEnter);
      section.addEventListener('mousemove', throttledMove, { passive: true });
      section.addEventListener('mouseleave', onLeave);
    };

    const unbindHover = () => {
      if (!section) return;
      section.removeEventListener('mouseenter', onEnter);
      section.removeEventListener('mousemove', throttledMove);
      section.removeEventListener('mouseleave', onLeave);
      hoveringRef.current = false;
      resetPointer();
      stopLoopIfIdle();
    };

    const onMediaChange = () => {
      unbindHover();
      bindHover();
    };

    bindHover();
    window.addEventListener('click', onClick);
    media.addEventListener('change', onMediaChange);

    return () => {
      unbindHover();
      window.removeEventListener('click', onClick);
      media.removeEventListener('change', onMediaChange);
      loopingRef.current = false;
      cancelAnimationFrame(rafRef.current);
    };
  }, [maxSpeed, speedTrigger, proximity, shockRadius, shockStrength, animateDot, startLoop, stopLoopIfIdle]);

  return (
    <section className={`dot-grid ${className}`} style={style}>
      <div ref={wrapperRef} className="dot-grid__wrap">
        <canvas ref={canvasRef} className="dot-grid__canvas" />
      </div>
    </section>
  );
};

export default DotGrid;
