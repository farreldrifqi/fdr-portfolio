import { ArrowUpRight, Command, Menu, X } from 'lucide-react';
import { motion, useScroll, useSpring } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Magnetic } from '@/components/motion/Magnetic';
import { Button } from '@/components/ui/button';
import { PROFILE } from '@/data/profile';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { useLanguage } from '@/i18n/LanguageContext';
import { scrollToTarget } from '@/lib/scroll';
import { cn } from '@/lib/utils';

const NAV_ITEMS = [
  { id: 'about', key: 'about' as const },
  { id: 'work', key: 'work' as const },
  { id: 'capabilities', key: 'capabilities' as const },
  { id: 'contact', key: 'contact' as const },
];

interface NavbarProps {
  onOpenCommand: () => void;
}

export function Navbar({ onOpenCommand }: NavbarProps) {
  const { locale, setLocale, copy } = useLanguage();
  const reducedMotion = useReducedMotion();
  const location = useLocation();
  const navigate = useNavigate();

  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Scroll-spy for home page sections
  useEffect(() => {
    if (location.pathname !== '/') {
      return undefined;
    }

    const sectionEls = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => el !== null,
    );
    if (sectionEls.length === 0) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-28% 0px -52% 0px', threshold: [0.1, 0.35, 0.6] },
    );

    for (const el of sectionEls) observer.observe(el);

    const onTopCheck = () => {
      if (window.scrollY < 260) {
        setActiveSection('');
      }
    };
    window.addEventListener('scroll', onTopCheck, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onTopCheck);
    };
  }, [location.pathname]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (drawerOpen && !dialog.open) {
      dialog.showModal();
    } else if (!drawerOpen && dialog.open) {
      dialog.close();
    }
  }, [drawerOpen]);

  const handleAnchorClick = (sectionId: string) => {
    setDrawerOpen(false);
    if (location.pathname === '/') {
      scrollToTarget(`#${sectionId}`);
      window.history.replaceState(null, '', `/#${sectionId}`);
    } else {
      navigate(`/#${sectionId}`);
    }
  };

  const handleBrandClick = () => {
    setDrawerOpen(false);
    if (location.pathname === '/') {
      scrollToTarget(0);
    }
  };

  const currentActive = location.pathname === '/' ? activeSection : location.pathname.startsWith('/work/') ? 'work' : '';

  return (
    <>
      {/* Ultra-thin reading progress line pinned flush to the very top edge (keeps bottom of navbar borderless) */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: reducedMotion ? scrollYProgress : scaleX }}
        className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[2px] w-full origin-left bg-accent"
      />

      <header className="fixed inset-x-0 top-0 z-40 w-full">
        {/* Progressive optical bokeh blur canopy behind transparent floating nav */}
        <div aria-hidden="true" className="navbar-bokeh-backdrop">
          <div className="navbar-bokeh-layer navbar-bokeh-layer-1" />
          <div className="navbar-bokeh-layer navbar-bokeh-layer-2" />
          <div className="navbar-bokeh-layer navbar-bokeh-layer-3" />
          <div className="navbar-bokeh-layer navbar-bokeh-layer-4" />
          <div className={cn('navbar-bokeh-veil', scrolled ? 'opacity-100' : 'opacity-25')} />
        </div>

        <div className="relative z-10 flex h-[4.5rem] w-full items-center justify-between px-4 sm:px-6 lg:px-10 xl:px-14">
          <Link
            to="/"
            onClick={handleBrandClick}
            className="inline-flex min-h-11 items-center text-xl font-extrabold tracking-[-0.04em] text-text-primary transition-colors hover:text-accent"
          >
            {PROFILE.monogram.slice(0, -1)}
            <span className="text-accent">.</span>
          </Link>

          <nav aria-label={copy.nav.primaryLabel} className="hidden items-center gap-1 md:flex">
            <ul className="flex items-center gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = currentActive === item.id;
                return (
                  <li key={item.id} className="relative">
                    <button
                      type="button"
                      onClick={() => handleAnchorClick(item.id)}
                      aria-current={isActive ? 'location' : undefined}
                      className={cn(
                        'relative z-10 inline-flex min-h-11 cursor-pointer items-center rounded-full px-4 text-sm font-semibold transition-colors',
                        isActive
                          ? 'text-accent'
                          : 'text-text-primary/80 hover:text-text-primary',
                      )}
                    >
                      {isActive ? (
                        <motion.span
                          layoutId={reducedMotion ? undefined : 'nav-active-pill'}
                          transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                          className="absolute inset-0 -z-10 rounded-full bg-accent-soft/90 shadow-2xs"
                        />
                      ) : null}
                      <span>{copy.nav[item.key]}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2 sm:gap-2.5">
            {/* Ctrl+K Command Palette Trigger */}
            <button
              type="button"
              onClick={onOpenCommand}
              aria-label={`${copy.nav.commandShortcut} (Ctrl+K)`}
              className="hidden min-h-11 cursor-pointer items-center gap-2 rounded-full border border-border-hairline/80 bg-bg-surface/65 px-3.5 font-mono text-xs font-medium text-text-secondary backdrop-blur-sm transition-colors hover:border-border-input hover:bg-bg-surface/90 hover:text-text-primary lg:inline-flex"
            >
              <Command className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
              <span>Ctrl K</span>
            </button>

            {/* Bilingual Toggle ID | EN */}
            <div
              role="group"
              aria-label={copy.nav.languageLabel}
              className="inline-flex items-center rounded-full border border-border-hairline/80 bg-bg-surface/65 p-0.5 backdrop-blur-sm"
            >
              {(['en', 'id'] as const).map((lang) => {
                const active = locale === lang;
                return (
                  <button
                    key={lang}
                    type="button"
                    onClick={() => setLocale(lang)}
                    aria-pressed={active}
                    className={cn(
                      'inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-full px-3 font-mono text-xs font-medium uppercase tracking-[0.06em] transition-colors',
                      active
                        ? 'bg-accent-soft text-accent'
                        : 'text-text-secondary hover:text-text-primary',
                    )}
                  >
                    {lang.toUpperCase()}
                  </button>
                );
              })}
            </div>

            <Magnetic className="hidden md:block">
              <Button type="button" onClick={() => handleAnchorClick('contact')}>
                <span>{copy.nav.cta}</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                  aria-hidden="true"
                />
              </Button>
            </Magnetic>

            <Button
              type="button"
              variant="secondary"
              size="icon"
              className="bg-bg-surface/75 backdrop-blur-sm md:hidden"
              aria-label={copy.nav.openMenu}
              aria-expanded={drawerOpen}
              aria-controls="mobile-nav-drawer"
              onClick={() => setDrawerOpen(true)}
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </Button>
          </div>
        </div>
      </header>

      {/* Native <dialog> mobile navigation drawer */}
      <dialog
        ref={dialogRef}
        id="mobile-nav-drawer"
        aria-label={copy.nav.drawerTitle}
        className="mobile-drawer"
        onClose={() => setDrawerOpen(false)}
        onClick={(event) => {
          if (event.target === dialogRef.current) {
            setDrawerOpen(false);
          }
        }}
      >
        <div className="flex h-full flex-col justify-between p-6">
          <div className="flex items-center justify-between border-b border-border-hairline pb-4">
            <span className="text-xl font-extrabold tracking-[-0.04em] text-text-primary">
              {PROFILE.monogram.slice(0, -1)}
              <span className="text-accent">.</span>
            </span>
            <Button
              type="button"
              variant="secondary"
              size="icon"
              autoFocus
              aria-label={copy.nav.closeMenu}
              onClick={() => setDrawerOpen(false)}
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </Button>
          </div>

          <nav aria-label={copy.nav.drawerTitle} className="my-auto py-8">
            <ul className="flex flex-col gap-2">
              {NAV_ITEMS.map((item, idx) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => handleAnchorClick(item.id)}
                    className="flex min-h-14 w-full cursor-pointer items-baseline gap-4 rounded-xl px-3 text-left transition-colors hover:bg-accent-soft"
                  >
                    <span className="font-mono text-xs font-medium text-accent">0{idx + 1}</span>
                    <span className="text-2xl font-bold tracking-[-0.02em] text-text-primary">
                      {copy.nav[item.key]}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex flex-col gap-3 border-t border-border-hairline pt-5">
            <Button
              type="button"
              variant="secondary"
              className="w-full"
              onClick={() => {
                setDrawerOpen(false);
                onOpenCommand();
              }}
            >
              <Command className="h-4 w-4 text-accent" aria-hidden="true" />
              <span>{copy.nav.commandShortcut}</span>
            </Button>
            <Button
              type="button"
              className="w-full"
              onClick={() => handleAnchorClick('contact')}
            >
              <span>{copy.nav.cta}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            <p className="text-center font-mono text-xs text-text-muted">{PROFILE.email}</p>
          </div>
        </div>
      </dialog>
    </>
  );
}
