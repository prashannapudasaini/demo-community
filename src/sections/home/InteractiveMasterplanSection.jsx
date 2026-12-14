import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Compass } from 'lucide-react';
import { createScopedAnimation, gsap, MOTION } from '../../animations/gsapConfig';
import { SplitTextReveal } from '../../components/SplitTextReveal';
import { MEDIA } from '../../data/media';

const SYSTEM_LAYERS = [
  {
    id: 'envelope',
    num: '01',
    title: 'Passive thermal envelope',
    category: 'Materials & daylight geometry',
    summary:
      'Fluted pale travertine facades, cedar louver screens, and deep cantilevered eaves moderate summer solar gain before mechanical cooling is sized.',
    verticalRoute: '/verticals#materials-craft',
    verticalLabel: 'Materials & Craft Division',
    image: MEDIA.verticalMaterials,
    specs: [
      { label: 'Envelope material', value: 'High-albedo fluted travertine' },
      { label: 'Shading device', value: 'Deep colonnades & cedar louvers' },
      { label: 'Thermal outcome', value: 'Reduced peak interior cooling load' },
    ],
  },
  {
    id: 'hydrology',
    num: '02',
    title: 'Circular watershed hydrology',
    category: 'Stormwater & wetland filtration',
    summary:
      'Terraced coastal bioswales, circular retention ponds, and permeable stone plazas capture seasonal rain and recharge aquifers safely.',
    verticalRoute: '/verticals#ecological-stewardship',
    verticalLabel: 'Ecological Stewardship Division',
    image: MEDIA.newsWater,
    specs: [
      { label: 'Capture network', value: 'Terraced bioswales & reed basins' },
      { label: 'Surface runoff', value: 'Closed-loop district reclamation' },
      { label: 'Resilience role', value: 'Buffers coastal and delta flood surges' },
    ],
  },
  {
    id: 'energy',
    num: '03',
    title: 'Clean energy microgrid',
    category: 'Photovoltaics & district storage',
    summary:
      'Terraced solar arrays integrated into hillside architecture pair with battery storage substations to stabilize clean district power.',
    verticalRoute: '/verticals#energy-utilities',
    verticalLabel: 'Energy & Utilities Division',
    image: MEDIA.verticalEnergy,
    specs: [
      { label: 'Generation asset', value: 'Hillside & canopy photovoltaic arrays' },
      { label: 'Grid architecture', value: 'Islanding-ready district microgrids' },
      { label: 'Civic priority', value: 'Protected feed for clinics & schools' },
    ],
  },
  {
    id: 'civic',
    num: '04',
    title: '15-minute civic fabric',
    category: 'Schools, clinics & transit links',
    summary:
      'K–12 learning campuses, primary wellness clinics, and light-rail gateways sit within comfortable walking distance of residential courtyards.',
    verticalRoute: '/verticals#civic-social',
    verticalLabel: 'Civic & Social Infrastructure',
    image: MEDIA.communityAcademic,
    specs: [
      { label: 'Social anchors', value: 'Education cloisters & primary care' },
      { label: 'Mobility spine', value: 'Light-rail & shaded pedestrian lanes' },
      { label: 'Public realm', value: 'Barrier-free limestone neighborhood courts' },
    ],
  },
];

/**
 * District Systems & Material Matrix (replaces the slider section).
 * Zero sliding/wiping animations: clean interactive SVG cross-section schematic
 * paired with calm GSAP opacity/scale crossfade and 3-column engineering specs.
 */
export function InteractiveMasterplanSection() {
  const sectionRef = useRef(null);
  const plateRef = useRef(null);
  const specRef = useRef(null);
  const [activeIdx, setActiveIdx] = useState(0);

  const active = SYSTEM_LAYERS[activeIdx] || SYSTEM_LAYERS[0];

  useLayoutEffect(() => {
    return createScopedAnimation(sectionRef, ({ gsap: g }) => {
      g.fromTo(
        '.matrix-reveal',
        { y: 16, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.08,
          ease: MOTION.easeSilk,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 84%',
            once: true,
          },
        }
      );
    });
  }, []);

  useEffect(() => {
    if (plateRef.current) {
      gsap.fromTo(
        plateRef.current,
        { opacity: 0.45, scale: 1.03 },
        { opacity: 1, scale: 1, duration: 0.65, ease: MOTION.easeSilk }
      );
    }
    if (specRef.current) {
      gsap.fromTo(
        specRef.current,
        { opacity: 0.4, y: 8 },
        { opacity: 1, y: 0, duration: 0.45, ease: MOTION.easeSilk }
      );
    }
  }, [activeIdx]);

  return (
    <section
      id="systems-matrix"
      ref={sectionRef}
      aria-labelledby="systems-matrix-heading"
      className="py-section bg-[#0F6E66] text-white border-b border-white/15"
    >
      <div className="editorial-container">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 mb-8 border-b border-white/20">
          <div className="space-y-2 max-w-2xl">
            <div className="matrix-reveal flex items-center gap-2">
              <Compass className="w-4 h-4 text-[#C5ECE6]" strokeWidth={1.5} aria-hidden="true" />
              <span className="eyebrow-label text-[#C5ECE6]">Integrated urban engineering</span>
            </div>
            <SplitTextReveal
              id="systems-matrix-heading"
              text="District systems and material matrix"
              className="text-3xl sm:text-5xl font-serif font-normal text-white leading-[1.06]"
            />
          </div>
          <p className="matrix-reveal text-sm text-[#E6F2F0] max-w-md leading-relaxed">
            Select any stratum in the architectural cross-section to inspect how stone envelopes, water retention, solar grids, and civic institutions lock together.
          </p>
        </div>

        <div className="matrix-reveal grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left 5 Cols: Interactive Architectural Strata Schematic + Layer Selectors */}
          <div className="lg:col-span-5 space-y-4">
            {/* Interactive Isometric Strata Diagram */}
            <div className="bg-[#0E1615] border border-white/20 rounded-xl p-5 text-white">
              <div className="flex items-center justify-between mb-3">
                <span className="mono-index text-[11px] text-[#7DD3C8]">
                  Architectural section diagram
                </span>
                <span className="text-[11px] text-[#9AA8A4]">Click stratum 01–04</span>
              </div>

              <svg
                viewBox="0 0 360 200"
                className="w-full h-auto select-none"
                role="img"
                aria-label="Interactive four-layer architectural section schematic"
              >
                {SYSTEM_LAYERS.map((layer, idx) => {
                  const isSel = idx === activeIdx;
                  const yBase = 24 + idx * 40;
                  return (
                    <g
                      key={layer.id}
                      onClick={() => setActiveIdx(idx)}
                      className="cursor-pointer"
                    >
                      <polygon
                        points={`48,${yBase + 16} 180,${yBase} 312,${yBase + 16} 180,${yBase + 32}`}
                        fill={isSel ? '#0F6E66' : '#162220'}
                        stroke={isSel ? '#7DD3C8' : 'rgba(213,223,220,0.35)'}
                        strokeWidth={isSel ? 1.8 : 1}
                      />
                      <text
                        x="180"
                        y={yBase + 20}
                        textAnchor="middle"
                        fill={isSel ? '#FFFFFF' : '#9AA8A4'}
                        fontSize="11"
                        fontFamily="JetBrains Mono, monospace"
                      >
                        {layer.num} · {layer.title}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* 4 Clean Layer Selector Buttons */}
            <div
              role="tablist"
              aria-label="Select district engineering layer"
              className="border border-white/20 rounded-xl overflow-hidden"
            >
              {SYSTEM_LAYERS.map((layer, idx) => {
                const isSel = idx === activeIdx;
                return (
                  <button
                    key={layer.id}
                    type="button"
                    role="tab"
                    aria-selected={isSel}
                    onClick={() => setActiveIdx(idx)}
                    className={`w-full text-left px-4 py-3.5 border-b border-[#E2E5E3] border-l-2 transition-colors flex items-baseline justify-between gap-3 ${
                      isSel
                        ? 'bg-[#F4F5F3] border-l-[#0F6E66]'
                        : 'bg-white border-l-transparent hover:bg-[#F4F5F3]/60'
                    }`}
                  >
                    <div className="flex items-baseline gap-3 min-w-0">
                      <span
                        className={`mono-index text-xs shrink-0 ${
                          isSel ? 'text-[#0F6E66]' : 'text-[#626E6B]'
                        }`}
                      >
                        {layer.num}
                      </span>
                      <span
                        className={`font-serif text-lg sm:text-xl leading-snug truncate ${
                          isSel ? 'text-[#111817]' : 'text-[#3F4A48]'
                        }`}
                      >
                        {layer.title}
                      </span>
                    </div>
                    <span className="text-[11px] text-[#626E6B] shrink-0 hidden sm:inline">
                      {layer.category}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right 7 Cols: Framed Visual Plate + 3-Column Technical Specs */}
          <div className="lg:col-span-7 space-y-4">
            <div className="relative overflow-hidden rounded-xl border border-white/20 bg-[#0E1615] aspect-[16/10]">
              <img
                ref={plateRef}
                key={active.image.src}
                src={active.image.src}
                alt={active.image.alt}
                width={active.image.width}
                height={active.image.height}
                loading="lazy"
                className="w-full h-full object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0E1615]/80 via-transparent to-transparent"
              />
              <div className="absolute top-4 left-4">
                <span className="liquid-glass-dark rounded-md px-3 py-1.5 font-mono text-xs text-[#7DD3C8]">
                  Layer {active.num} · {active.category}
                </span>
              </div>
              <p className="absolute bottom-4 left-4 right-4 text-xs sm:text-sm text-[#E4ECEA]">
                {active.image.caption}
              </p>
            </div>

            <div
              ref={specRef}
              className="bg-[#F4F5F3] border border-white/20 rounded-xl p-6 space-y-5"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <h3 className="font-serif text-2xl sm:text-3xl text-[#111817]">
                  {active.title}
                </h3>
                <Link
                  to={active.verticalRoute}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#0F6E66] hover:text-[#111817] transition-colors shrink-0"
                >
                  <span className="link-underline">{active.verticalLabel}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
                </Link>
              </div>

              <p className="text-sm text-[#3F4A48] leading-relaxed">{active.summary}</p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-[#E2E5E3]">
                {active.specs.map((spec) => (
                  <div key={spec.label} className="space-y-1">
                    <span className="text-[11px] font-medium text-[#626E6B] block">
                      {spec.label}
                    </span>
                    <span className="text-sm font-medium text-[#111817] leading-snug block">
                      {spec.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
