import { useCallback, useEffect, useLayoutEffect, useRef } from 'react';
import { Waves } from 'lucide-react';
import { createScopedAnimation, MOTION, prefersReducedMotion } from '../animations/gsapConfig';
import { SplitTextReveal } from './SplitTextReveal';

/**
 * Signature Effect: Physical Optical Water-Refraction Ripple Simulation
 * Computes a perspective-foreshortened 2D shallow-water heightfield strictly inside
 * the infinity pool's water plane, displacing the reflected mountain/cloud pixels
 * with Fresnel crest highlights and specular troughs. Sleeps automatically when calm.
 */
export function PondRippleSurface({ data }) {
  const sectionRef = useRef(null);
  const stageRef = useRef(null);
  const imgRef = useRef(null);
  const canvasRef = useRef(null);
  const simRef = useRef(null);
  const rafRef = useRef(null);
  const lastPointerRef = useRef(null);
  const hasAutoRippledRef = useRef(false);

  useLayoutEffect(() => {
    return createScopedAnimation(sectionRef, ({ gsap, reduced }) => {
      if (reduced) return;
      gsap.fromTo(
        '.pond-frame',
        { clipPath: 'inset(6% 2% 6% 2%)', scale: 0.99 },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          scale: 1,
          duration: 1.0,
          ease: MOTION.easeSilk,
          scrollTrigger: {
            trigger: '.pond-frame',
            start: 'top 86%',
            once: true,
          },
        }
      );
    });
  }, []);

  const stopLoop = useCallback(() => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  }, []);

  // Build / rebuild offscreen cropped base buffer + water heightfield arrays matching stage aspect ratio
  const initSimulation = useCallback(() => {
    const stage = stageRef.current;
    const img = imgRef.current;
    const canvas = canvasRef.current;
    if (!stage || !img || !canvas || !img.complete || !img.naturalWidth) return;

    const rect = stage.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const simW = 420;
    const simH = Math.max(150, Math.round(simW * (rect.height / rect.width)));

    canvas.width = simW;
    canvas.height = simH;

    // Replicate CSS `object-cover object-bottom` onto an offscreen canvas
    const baseCanvas = document.createElement('canvas');
    baseCanvas.width = simW;
    baseCanvas.height = simH;
    const baseCtx = baseCanvas.getContext('2d', { willReadFrequently: true });
    if (!baseCtx) return;

    const imgRatio = img.naturalWidth / img.naturalHeight;
    const canRatio = simW / simH;
    let drawW;
    let drawH;
    let offsetX;
    let offsetY;

    if (imgRatio > canRatio) {
      drawH = simH;
      drawW = simH * imgRatio;
      offsetX = (simW - drawW) / 2;
      offsetY = 0;
    } else {
      drawW = simW;
      drawH = simW / imgRatio;
      offsetX = 0;
      offsetY = simH - drawH;
    }

    baseCtx.drawImage(img, offsetX, offsetY, drawW, drawH);
    const baseImageData = baseCtx.getImageData(0, 0, simW, simH);

    // Exact water-plane bounds matching the infinity pool edge & left coping
    const waterlineY = Math.max(2, Math.min(simH - 12, Math.round(offsetY + drawH * 0.545)));
    const waterHeightSpan = Math.max(1, simH - waterlineY);

    const leftBounds = new Int16Array(simH);
    for (let y = 0; y < simH; y += 1) {
      if (y < waterlineY) {
        leftBounds[y] = simW;
      } else {
        const progress = (y - waterlineY) / waterHeightSpan;
        leftBounds[y] = Math.max(
          1,
          Math.min(simW - 12, Math.round(offsetX + drawW * (0.082 + 0.068 * progress)))
        );
      }
    }

    const outCtx = canvas.getContext('2d');
    if (!outCtx) return;
    const outImageData = outCtx.createImageData(simW, simH);

    simRef.current = {
      simW,
      simH,
      waterlineY,
      leftBounds,
      baseData: baseImageData.data,
      outImageData,
      outData: outImageData.data,
      outCtx,
      prevBuf: new Float32Array(simW * simH),
      currBuf: new Float32Array(simW * simH),
    };
  }, []);

  const stepAndRender = useCallback(() => {
    const sim = simRef.current;
    if (!sim) {
      rafRef.current = null;
      return;
    }

    const { simW, simH, waterlineY, leftBounds, baseData, outImageData, outData, outCtx } = sim;
    const prev = sim.prevBuf;
    const curr = sim.currBuf;
    let maxEnergy = 0;

    // 1. Perspective-foreshortened 2D shallow-water wave step (kx + ky = 0.5, 2*(kx+ky) = 1.0)
    const kx = 0.36;
    const ky = 0.14;
    const damping = 0.976;

    for (let y = waterlineY + 1; y < simH - 1; y += 1) {
      const rowOffset = y * simW;
      const startX = leftBounds[y] + 1;
      for (let x = startX; x < simW - 1; x += 1) {
        const i = rowOffset + x;
        let next =
          ((prev[i - 1] + prev[i + 1]) * kx + (prev[i - simW] + prev[i + simW]) * ky) * 2 -
          curr[i];
        next *= damping;
        if (next > 240) next = 240;
        else if (next < -240) next = -240;
        curr[i] = next;
        const absN = next < 0 ? -next : next;
        if (absN > maxEnergy) maxEnergy = absN;
      }
    }

    // Swap ping-pong wave height buffers
    sim.prevBuf = curr;
    sim.currBuf = prev;
    const wave = sim.prevBuf;

    // 2. Sleep cleanly when ripples subside — keep crisp underlying native <img> untouched
    if (maxEnergy < 0.12) {
      sim.prevBuf.fill(0);
      sim.currBuf.fill(0);
      outCtx.clearRect(0, 0, simW, simH);
      rafRef.current = null;
      return;
    }

    // 3. Refract underlying reflection pixels + apply subtle Fresnel crest highlights strictly over water
    outData.fill(0);
    for (let y = waterlineY; y < simH - 1; y += 1) {
      const rowOffset = y * simW;
      const leftBound = leftBounds[y];
      const featherY = Math.min(1, (y - waterlineY) / 8);

      for (let x = leftBound; x < simW - 1; x += 1) {
        const i = rowOffset + x;
        const gx = x > leftBound ? wave[i - 1] - wave[i + 1] : 0;
        const gy = y > waterlineY ? wave[i - simW] - wave[i + simW] : 0;

        let sx = Math.round(x + gx * 0.16);
        if (sx < leftBound) sx = leftBound;
        else if (sx >= simW) sx = simW - 1;

        let sy = Math.round(y + gy * 0.28);
        if (sy < waterlineY) sy = waterlineY;
        else if (sy >= simH) sy = simH - 1;

        const srcIdx = (sy * simW + sx) * 4;
        const dstIdx = i * 4;

        let shade = (gy * 0.72 + gx * 0.36) * 0.55;
        if (shade > 48) shade = 48;
        else if (shade < -34) shade = -34;

        const r = baseData[srcIdx] + shade;
        const g = baseData[srcIdx + 1] + shade;
        const b = baseData[srcIdx + 2] + shade;

        const featherX = Math.min(1, (x - leftBound) / 8);
        const alpha = Math.round(255 * featherX * featherY);

        outData[dstIdx] = r < 0 ? 0 : r > 255 ? 255 : r;
        outData[dstIdx + 1] = g < 0 ? 0 : g > 255 ? 255 : g;
        outData[dstIdx + 2] = b < 0 ? 0 : b > 255 ? 255 : b;
        outData[dstIdx + 3] = alpha;
      }
    }

    outCtx.putImageData(outImageData, 0, 0);
    rafRef.current = requestAnimationFrame(stepAndRender);
  }, []);

  const ensureRunning = useCallback(() => {
    if (!rafRef.current && !prefersReducedMotion()) {
      rafRef.current = requestAnimationFrame(stepAndRender);
    }
  }, [stepAndRender]);

  // Inject an elliptical Gaussian droplet disturbance strictly within water bounds
  const disturbWater = useCallback(
    (nx, ny, radiusX = 11, strength = 185, clampToWater = false) => {
      if (prefersReducedMotion()) return;
      if (!simRef.current) initSimulation();
      const sim = simRef.current;
      if (!sim) return;

      const { simW, simH, waterlineY, leftBounds, prevBuf } = sim;
      const cx = Math.round(nx * simW);
      let cy = Math.round(ny * simH);

      if (cy < waterlineY + 2) {
        if (!clampToWater) return;
        cy = waterlineY + 6;
      }
      if (cy >= simH - 2) cy = simH - 3;

      const leftBound = leftBounds[cy];
      if (cx <= leftBound + 2) {
        if (!clampToWater) return;
        return;
      }

      const rx = radiusX;
      const ry = Math.max(2, radiusX * 0.44);
      const rx2 = rx * rx;
      const ry2 = ry * ry;

      const minY = Math.max(waterlineY + 1, Math.floor(cy - ry));
      const maxY = Math.min(simH - 2, Math.ceil(cy + ry));

      for (let y = minY; y <= maxY; y += 1) {
        const dy = y - cy;
        const normY = (dy * dy) / ry2;
        const minX = Math.max(leftBounds[y] + 1, Math.floor(cx - rx));
        const maxX = Math.min(simW - 2, Math.ceil(cx + rx));
        const rowOffset = y * simW;

        for (let x = minX; x <= maxX; x += 1) {
          const dx = x - cx;
          const dist2 = (dx * dx) / rx2 + normY;
          if (dist2 <= 1) {
            const impulse = strength * Math.exp(-dist2 * 2.8);
            prevBuf[rowOffset + x] += impulse;
          }
        }
      }

      ensureRunning();
    },
    [ensureRunning, initSimulation]
  );

  // ResizeObserver keeps simulation buffer synced with container aspect ratio
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return undefined;

    const ro = new ResizeObserver(() => {
      initSimulation();
    });
    ro.observe(stage);

    return () => {
      ro.disconnect();
      stopLoop();
    };
  }, [initSimulation, stopLoop]);

  // Trigger a single subtle organic drop when scrolled into view so bent reflections are visible
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || prefersReducedMotion()) return undefined;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAutoRippledRef.current) {
            hasAutoRippledRef.current = true;
            setTimeout(() => {
              disturbWater(0.56, 0.72, 10, 165, true);
            }, 350);
          }
        });
      },
      { threshold: 0.35 }
    );
    io.observe(stage);

    return () => io.disconnect();
  }, [disturbWater]);

  const getNormalizedCoords = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    return {
      nx: Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width)),
      ny: Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height)),
    };
  };

  const handlePointerDown = (e) => {
    const { nx, ny } = getNormalizedCoords(e);
    lastPointerRef.current = { nx, ny };
    disturbWater(nx, ny, 11.5, 195, true);
  };

  const handlePointerMove = (e) => {
    const { nx, ny } = getNormalizedCoords(e);
    const prev = lastPointerRef.current;
    lastPointerRef.current = { nx, ny };

    if (!prev) {
      disturbWater(nx, ny, 5.5, 50, false);
      return;
    }

    const dx = nx - prev.nx;
    const dy = ny - prev.ny;
    const dist = Math.hypot(dx, dy);
    const steps = Math.min(5, Math.max(1, Math.ceil(dist * 32)));
    for (let s = 1; s <= steps; s += 1) {
      const t = s / steps;
      disturbWater(prev.nx + dx * t, prev.ny + dy * t, 5.5, 42, false);
    }
  };

  const handlePointerLeave = () => {
    lastPointerRef.current = null;
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      disturbWater(0.55, 0.72, 11.5, 195, true);
    }
  };

  return (
    <section
      ref={sectionRef}
      className="bg-white py-section border-t border-[#E2E5E3]"
    >
      <div className="editorial-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-7">
          <div className="lg:col-span-7 space-y-2">
            <div className="flex items-center gap-2">
              <Waves className="w-4 h-4 text-[#0F6E66]" strokeWidth={1.5} aria-hidden="true" />
              <span className="eyebrow-label">Reflecting basin study</span>
            </div>
            <SplitTextReveal
              text={data.title}
              className="text-3xl sm:text-5xl font-serif font-normal text-[#111817] leading-[1.06]"
            />
          </div>
          <p className="lg:col-span-5 text-sm sm:text-base text-[#3F4A48] leading-relaxed">
            {data.description}
          </p>
        </div>

        <div
          ref={stageRef}
          role="button"
          tabIndex={0}
          aria-label="Interactive reflecting pool surface. Click or move pointer over the water, or press Enter to refract water waves across the reflection."
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          onKeyDown={handleKeyDown}
          className="pond-frame relative aspect-[16/10] sm:aspect-[21/9] w-full overflow-hidden rounded-2xl border border-[#E2E5E3] bg-[#0E1615] cursor-pointer focus-visible:ring-2 focus-visible:ring-[#0F6E66] select-none touch-pan-y"
        >
          <img
            ref={imgRef}
            src={data.image.src}
            alt={data.image.alt}
            width={data.image.width}
            height={data.image.height}
            loading="eager"
            onLoad={initSimulation}
            className="w-full h-full object-cover object-bottom"
          />

          {/* Real-Time Optical Refraction Overlay restricted to Water Plane */}
          <canvas
            ref={canvasRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 w-full h-full"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0E1615]/30 via-transparent to-transparent"
          />

          <div className="pointer-events-none absolute bottom-4 right-4">
            <span className="liquid-glass-dark px-3.5 py-1.5 rounded-lg font-mono text-xs text-white">
              Tap or glide across water surface
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
