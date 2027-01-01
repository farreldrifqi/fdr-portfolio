import { ArrowUp } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import { CursorDrivenParticleTypography } from '@/components/ui/cursor-driven-particle-typography';
import { PROFILE } from '@/data/profile';
import { useCopy } from '@/i18n/LanguageContext';
import { scrollToTarget } from '@/lib/scroll';

export function Footer() {
  const copy = useCopy();
  const location = useLocation();
  const navigate = useNavigate();

  const handleNav = (id: string) => {
    if (location.pathname === '/') {
      scrollToTarget(`#${id}`);
    } else {
      navigate(`/#${id}`);
    }
  };

  return (
    <footer
      className="parallax-stage-footer bg-bg-canvas"
      data-parallax-stage="footer"
    >
      <div className="w-full px-4 pt-12 pb-6 sm:px-6 sm:pt-14 lg:px-10 xl:px-14">
        <div className="flex flex-col justify-between gap-6 border-t border-border-hairline/70 pt-10 pb-8 md:flex-row md:items-center">
          <div className="space-y-1">
            <p className="text-sm font-semibold text-text-primary">{copy.footer.rights}</p>
            <p className="text-sm text-text-muted">{copy.footer.builtWith}</p>
          </div>

          <div className="flex flex-wrap items-center gap-2 sm:gap-4">
            {(['about', 'work', 'capabilities', 'contact'] as const).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => handleNav(key)}
                className="inline-flex min-h-11 cursor-pointer items-center px-2 font-mono text-xs font-medium uppercase tracking-[0.08em] text-text-secondary transition-colors hover:text-accent"
              >
                {copy.nav[key]}
              </button>
            ))}

            <button
              type="button"
              onClick={() => scrollToTarget(0)}
              aria-label={copy.footer.backToTop}
              className="inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-full border border-border-hairline bg-bg-canvas text-text-secondary transition-colors hover:border-accent hover:text-accent"
            >
              <ArrowUp className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Monumental edge-to-edge interactive particle wordmark with curtain reveal */}
        <div className="w-full overflow-clip pt-4">
          <div
            className="parallax-footer-wordmark w-full"
            data-parallax="footer-wordmark"
          >
            <CursorDrivenParticleTypography
              text={PROFILE.displayName}
              fontSize={220}
              fontWeight={400}
              fontFamily='"Special Gothic Expanded One", system-ui, sans-serif'
              letterSpacing={-0.03}
              particleSize={1.55}
              particleDensity={3.4}
              dispersionStrength={15}
              returnSpeed={0.09}
              interactionRadius={120}
              className="h-28 text-accent sm:h-40 md:h-48 lg:h-56 xl:h-64"
            />
          </div>
        </div>
      </div>
    </footer>
  );
}
