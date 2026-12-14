import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { NAV_ITEMS } from '../data/navigation';
import { COMMUNITIES } from '../data/communities';
import { gsap } from '../animations/gsapConfig';

export function Navbar() {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [hoveredMegaComm, setHoveredMegaComm] = useState(COMMUNITIES[0]);
  const [aboutDropdownOpen, setAboutDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const progressBarRef = useRef(null);

  const isOverDarkHero = pathname === '/' && !scrolled && !megaOpen;

  useEffect(() => {
    setMegaOpen(false);
    setAboutDropdownOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const openDrawer = () => setMobileOpen(true);
    window.addEventListener('aurora:open-mobile-menu', openDrawer);
    return () => window.removeEventListener('aurora:open-mobile-menu', openDrawer);
  }, []);

  useEffect(() => {
    if (!progressBarRef.current) return undefined;
    const ctx = gsap.context(() => {
      gsap.to(progressBarRef.current, {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: document.documentElement,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.25,
        },
      });
    });
    return () => ctx.revert();
  }, [pathname]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setMegaOpen(false);
        setAboutDropdownOpen(false);
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const primaryLinks = NAV_ITEMS.filter((item) => item.path !== '/contact');
  const contactItem = NAV_ITEMS.find((item) => item.path === '/contact');

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-[background-color,border-color,box-shadow] duration-300 ease-silk ${
        isOverDarkHero
          ? 'bg-gradient-to-b from-[#0E1615]/75 via-[#0E1615]/35 to-transparent border-b border-transparent'
          : 'bg-white/95 backdrop-blur-md border-b border-[#E2E5E3] shadow-editorial'
      }`}
    >
      <div className="editorial-container">
        <nav
          aria-label="Primary Navigation"
          className="flex items-center justify-between h-16 lg:h-[72px]"
        >
          <Link to="/" aria-label="AURORA GROUP Home" className="focus-visible:outline-none">
            <BrandMark tone={isOverDarkHero ? 'light' : 'dark'} compact />
          </Link>

          {/* Desktop Navigation — Quiet, Architectural Sentence Case */}
          <ul className="hidden lg:flex items-center gap-5 xl:gap-7">
            {primaryLinks.map((item) => {
              if (item.hasMegaMenu) {
                const isActive = pathname.startsWith('/communities');
                return (
                  <li key={item.path} className="relative">
                    <button
                      type="button"
                      aria-expanded={megaOpen}
                      aria-controls="communities-mega-menu"
                      onClick={() => {
                        setMegaOpen((prev) => !prev);
                        setAboutDropdownOpen(false);
                      }}
                      className={`inline-flex items-center gap-1.5 text-[14px] font-medium transition-colors duration-150 ${
                        isOverDarkHero
                          ? isActive || megaOpen
                            ? 'text-[#7DD3C8]'
                            : 'text-white/90 hover:text-white'
                          : isActive || megaOpen
                            ? 'text-[#0F6E66]'
                            : 'text-[#111817] hover:text-[#0F6E66]'
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-200 ${
                          megaOpen ? 'rotate-180' : ''
                        }`}
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                    </button>
                  </li>
                );
              }

              if (item.children && !item.hasMegaMenu) {
                const isActive = pathname === item.path;
                return (
                  <li
                    key={item.path}
                    className="relative"
                    onMouseEnter={() => setAboutDropdownOpen(true)}
                    onMouseLeave={() => setAboutDropdownOpen(false)}
                  >
                    <NavLink
                      to={item.path}
                      className={`inline-flex items-center gap-1 text-[14px] font-medium transition-colors duration-150 ${
                        isOverDarkHero
                          ? isActive
                            ? 'text-[#7DD3C8]'
                            : 'text-white/90 hover:text-white'
                          : isActive
                            ? 'text-[#0F6E66]'
                            : 'text-[#111817] hover:text-[#0F6E66]'
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronDown className="w-3.5 h-3.5 opacity-65" strokeWidth={1.5} aria-hidden="true" />
                    </NavLink>
                    {aboutDropdownOpen && (
                      <div className="absolute left-0 top-full pt-3 w-64">
                        <div className="bg-white border border-[#E2E5E3] rounded-xl p-2 shadow-editorial space-y-0.5">
                          {item.children.map((sub) => (
                            <Link
                              key={sub.path}
                              to={sub.path}
                              onClick={() => setAboutDropdownOpen(false)}
                              className="flex items-center justify-between rounded-lg px-3 py-2 text-[13px] text-[#111817] hover:bg-[#F4F5F3] transition-colors"
                            >
                              <span className="font-medium">{sub.label}</span>
                              <span className="font-mono text-[11px] text-[#626E6B]">
                                {sub.note}
                              </span>
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}
                  </li>
                );
              }

              return (
                <li key={item.path}>
                  <NavLink
                    to={item.path}
                    end={item.path === '/'}
                    className={({ isActive }) =>
                      `inline-flex items-center text-[14px] font-medium link-underline transition-colors duration-150 ${
                        isOverDarkHero
                          ? isActive
                            ? 'text-[#7DD3C8]'
                            : 'text-white/90 hover:text-white'
                          : isActive
                            ? 'text-[#0F6E66]'
                            : 'text-[#111817] hover:text-[#0F6E66]'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                </li>
              );
            })}
          </ul>

          {/* Right Action & Mobile Trigger */}
          <div className="flex items-center gap-3">
            {contactItem && (
              <Link
                to={contactItem.path}
                className={`hidden lg:inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-[13px] font-medium transition-colors duration-150 ${
                  isOverDarkHero
                    ? 'border border-white/30 bg-white/10 text-white hover:bg-white hover:text-[#0E1615]'
                    : 'bg-[#0E1615] text-white hover:bg-[#0F6E66]'
                }`}
              >
                <span>{contactItem.label}</span>
                <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
              </Link>
            )}

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-expanded={mobileOpen}
              aria-label="Open navigation menu"
              className={`lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-lg border transition-colors ${
                isOverDarkHero
                  ? 'border-white/30 bg-white/10 text-white'
                  : 'border-[#E2E5E3] bg-white text-[#111817]'
              }`}
            >
              <Menu className="w-4 h-4" strokeWidth={1.5} />
            </button>
          </div>
        </nav>
      </div>

      {/* Scroll Progress Hairline */}
      <div className="h-[2px] w-full bg-transparent overflow-hidden">
        <div
          ref={progressBarRef}
          className={`h-full w-full origin-left scale-x-0 ${
            isOverDarkHero ? 'bg-[#7DD3C8]' : 'bg-[#0F6E66]'
          }`}
        />
      </div>

      {/* Full-Width Desktop Communities Directory Mega Menu */}
      {megaOpen && (
        <div
          id="communities-mega-menu"
          className="hidden lg:block border-t border-[#E2E5E3] bg-white shadow-editorial"
        >
          <div className="editorial-container py-8">
            <div className="flex items-end justify-between border-b border-[#E2E5E3] pb-4 mb-6">
              <div>
                <span className="eyebrow-label block">
                  Portfolio Index · 14 Masterplanned Districts
                </span>
                <h2 className="text-3xl font-serif font-normal text-[#111817] mt-1">
                  Explore Communities
                </h2>
              </div>
              <div className="flex items-center gap-3">
                <Link
                  to="/communities"
                  onClick={() => setMegaOpen(false)}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#0E1615] hover:bg-[#0F6E66] text-white px-4 py-2 text-[13px] font-medium transition-colors"
                >
                  <span>Overview directory</span>
                  <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                </Link>
                <button
                  type="button"
                  onClick={() => setMegaOpen(false)}
                  aria-label="Close Communities Mega Menu"
                  className="h-9 w-9 inline-flex items-center justify-center rounded-lg border border-[#E2E5E3] bg-white text-[#111817] hover:bg-[#F4F5F3]"
                >
                  <X className="w-4 h-4" strokeWidth={1.5} />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-12 gap-8 items-start">
              <div className="col-span-8 grid grid-cols-2 xl:grid-cols-3 gap-x-6 gap-y-1">
                {COMMUNITIES.map((community) => (
                  <Link
                    key={community.slug}
                    to={`/communities/${community.slug}`}
                    onMouseEnter={() => setHoveredMegaComm(community)}
                    onFocus={() => setHoveredMegaComm(community)}
                    onClick={() => setMegaOpen(false)}
                    className="group flex items-baseline gap-3 py-2.5 border-b border-[#E2E5E3] hover:border-[#0F6E66] transition-colors"
                  >
                    <span className="mono-index text-xs text-[#0F6E66] group-hover:text-[#111817]">
                      {community.number}
                    </span>
                    <div className="min-w-0">
                      <p className="text-[13px] font-medium text-[#111817] truncate">
                        {community.name}
                      </p>
                      <p className="text-[12px] text-[#626E6B] truncate">
                        {community.typology}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>

              <div className="col-span-4">
                <Link
                  to={`/communities/${hoveredMegaComm.slug}`}
                  onClick={() => setMegaOpen(false)}
                  className="block space-y-3 group"
                >
                  <div className="aspect-[16/10] overflow-hidden bg-[#F4F5F3] rounded-xl border border-[#E2E5E3]">
                    <img
                      src={hoveredMegaComm.heroImage.src}
                      alt={hoveredMegaComm.heroImage.alt}
                      width={hoveredMegaComm.heroImage.width}
                      height={hoveredMegaComm.heroImage.height}
                      className="w-full h-full object-cover transition-transform duration-500 ease-silk group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="space-y-1">
                    <span className="font-mono text-xs text-[#0F6E66] block">
                      {hoveredMegaComm.number} · {hoveredMegaComm.typology}
                    </span>
                    <p className="font-serif text-2xl text-[#111817]">{hoveredMegaComm.name}</p>
                    <p className="text-[13px] text-[#3F4A48] line-clamp-2">
                      {hoveredMegaComm.shortDescription}
                    </p>
                  </div>
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Full-Screen Adaptive Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className="lg:hidden fixed inset-0 z-[60] bg-white flex flex-col justify-between p-6 overflow-y-auto"
        >
          <div className="flex items-center justify-between pb-5 border-b border-[#E2E5E3]">
            <Link to="/" onClick={() => setMobileOpen(false)}>
              <BrandMark compact />
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close navigation menu"
              className="h-10 w-10 inline-flex items-center justify-center rounded-lg border border-[#E2E5E3] bg-white text-[#111817]"
            >
              <X className="w-4 h-4" strokeWidth={1.5} />
            </button>
          </div>

          <ul className="py-6 space-y-1">
            {NAV_ITEMS.map((item, idx) => (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  end={item.path === '/'}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `flex items-baseline justify-between py-3.5 border-b border-[#E2E5E3] font-serif text-3xl transition-colors ${
                      isActive ? 'text-[#0F6E66]' : 'text-[#111817]'
                    }`
                  }
                >
                  <span>{item.label}</span>
                  <span className="mono-index text-xs text-[#626E6B]">
                    0{idx + 1}
                  </span>
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="pt-4">
            <Link
              to="/communities"
              onClick={() => setMobileOpen(false)}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#0E1615] hover:bg-[#0F6E66] text-white py-3.5 text-sm font-medium transition-colors"
            >
              <span>Browse all 14 communities</span>
              <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
