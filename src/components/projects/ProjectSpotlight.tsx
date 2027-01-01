import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ConcaveCarousel, type CarouselSlide } from '@/components/ui/concave-carousel';
import { useLanguage } from '@/i18n/LanguageContext';
import type { Project } from '@/lib/types';
import { parallaxVars } from '@/lib/utils';

/**
 * Full-bleed editorial project spotlight:
 * - Giant Electric Cobalt project wordmark centered above/kissing the curved stage
 * - Full-bleed 3D Concave Cylindrical Carousel with Optical Edge Blur,
 *   Cobalt liquid-glass rim fade, inertial drag, keyboard controls & click-to-expand Lightbox
 * - Clean borderless editorial summary, concise stack line, verified facts & CTAs below
 */
export function ProjectSpotlight({ project }: { project: Project }) {
  const { copy, pick } = useLanguage();

  const slides = useMemo<CarouselSlide[]>(
    () =>
      project.media.gallery
        .filter((shot): shot is typeof shot & { src: string } => Boolean(shot.src))
        .map((shot) => ({
          id: shot.id,
          src: shot.src,
          title: pick(shot.title),
          caption: pick(shot.caption),
        })),
    [project.media.gallery, pick],
  );

  return (
    <article className="w-full">
      {/* Giant Electric Cobalt project wordmark centered above the full-bleed concave carousel */}
      <div
        className="parallax-stage-showcase relative w-full"
        data-parallax-stage="cover"
      >
        <div
          className="parallax-showcase-layer relative z-0 -mb-4 px-4 text-center sm:-mb-7 sm:px-6 lg:-mb-11 lg:px-10 xl:px-14"
          data-parallax="cover-layer"
          data-px-from="14"
          data-px-to="-10"
          style={parallaxVars(14, -10)}
        >
          <h3 className="font-display text-[clamp(2.1rem,8.4vw,8.25rem)] leading-[0.88] font-normal tracking-[-0.03em] text-accent">
            {project.title}
          </h3>
        </div>

        {/* Full-bleed edge-to-edge 3D Concave Edge-Blur Carousel */}
        <div className="relative z-10 w-full">
          <ConcaveCarousel
            slides={slides}
            ariaLabel={`${project.title} — ${pick(project.subtitle)}`}
            prevLabel={copy.work.carouselPrev}
            nextLabel={copy.work.carouselNext}
            expandLabel={copy.work.carouselExpand}
            closeLabel={copy.work.carouselClose}
            dragHint={copy.work.carouselHint}
          />
        </div>
      </div>

      {/* Borderless Editorial Metadata & CTA Row below carousel */}
      <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-14">
        <div className="mt-10 grid grid-cols-1 gap-8 border-t border-border-hairline pt-8 lg:mt-12 lg:grid-cols-12 lg:items-start lg:gap-10">
          {/* Left: Editorial summary, concise stack list, and primary CTAs */}
          <div className="space-y-5 lg:col-span-6">
            <p className="max-w-xl text-base leading-relaxed text-text-secondary sm:text-lg">
              {pick(project.summary)}
            </p>

            <p className="font-mono text-xs font-medium tracking-[0.04em] text-text-muted">
              {project.techStack.slice(0, 6).join(' · ')}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Button asChild size="lg" className="w-full sm:w-auto">
                <Link to={`/work/${project.slug}`}>
                  <span>{copy.work.readCaseStudy}</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </Button>

              {project.links.live ? (
                <Button asChild variant="secondary" size="lg" className="w-full sm:w-auto">
                  <a href={project.links.live} target="_blank" rel="noopener noreferrer">
                    <span>{copy.work.liveSite}</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </Button>
              ) : null}
            </div>
          </div>

          {/* Right: Clean verified Cobalt typographic anchors (strictly real facts, zero invented metrics) */}
          <dl className="grid grid-cols-2 gap-6 sm:gap-10 lg:col-span-5 lg:col-start-8">
            <div className="space-y-1.5">
              <dt className="font-mono text-[clamp(1.75rem,3.4vw,2.75rem)] leading-none font-bold tracking-[-0.03em] text-accent">
                {copy.work.scopeValue}
              </dt>
              <dd className="text-sm leading-snug text-text-secondary">
                {copy.work.scopeCaption}
              </dd>
            </div>

            <div className="space-y-1.5">
              <dt className="font-mono text-[clamp(1.75rem,3.4vw,2.75rem)] leading-none font-bold tracking-[-0.03em] text-accent">
                {project.year}
              </dt>
              <dd className="text-sm leading-snug text-text-secondary">
                {pick(project.role)}
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </article>
  );
}
