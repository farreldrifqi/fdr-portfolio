import { ArrowLeft, ArrowUpRight, Monitor, Smartphone } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { JavaraDeviceShowcase } from '@/components/projects/JavaraDeviceShowcase';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { getProjectBySlug } from '@/data/projects';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { useLanguage } from '@/i18n/LanguageContext';
import { NotFoundPage } from '@/pages/NotFoundPage';
import { parallaxVars, staggerDelay } from '@/lib/utils';

const GALLERY_PARALLAX: ReadonlyArray<readonly [number, number]> = [
  [14, -10],
  [26, -16],
  [38, -22],
];

export function CaseStudyPage() {
  const { slug } = useParams<{ slug: string }>();
  const { copy, pick } = useLanguage();

  const project = slug ? getProjectBySlug(slug) : undefined;
  useDocumentTitle(
    project ? `${project.title} — ${copy.meta.caseStudyTitleSuffix}` : copy.meta.notFoundTitle,
  );

  if (!project) {
    return <NotFoundPage />;
  }

  return (
    <article className="w-full px-4 pt-24 pb-12 sm:px-6 sm:pt-28 sm:pb-16 lg:px-10 lg:pt-32 lg:pb-20 xl:px-14">
      {/* Back navigation */}
      <Link
        to="/#work"
        className="inline-flex min-h-11 items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.1em] text-accent transition-colors hover:text-accent-hover"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>{copy.caseStudy.backToWork}</span>
      </Link>

      {/* Case Study Header */}
      <header className="mt-6 space-y-6">
        <div className="space-y-3">
          <p className="text-sm font-medium text-text-muted">{pick(project.context)}</p>
          <h1 className="text-[clamp(2.25rem,5.5vw,4rem)] leading-[1.05] font-extrabold tracking-[-0.035em] text-text-primary">
            {project.title}
          </h1>
          <p className="max-w-3xl text-lg leading-relaxed text-text-secondary sm:text-xl">
            {pick(project.subtitle)}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {project.links.live ? (
            <Button asChild size="lg" className="w-full sm:w-auto">
              <a href={project.links.live} target="_blank" rel="noopener noreferrer">
                <span>{copy.caseStudy.visitLive}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </Button>
          ) : null}

          {project.links.repo ? (
            <Button asChild variant="secondary" size="lg" className="w-full sm:w-auto">
              <a href={project.links.repo} target="_blank" rel="noopener noreferrer">
                <span>{copy.caseStudy.viewRepo}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </Button>
          ) : null}
        </div>
      </header>

      {/* 4-column Overview Grid */}
      <dl className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          [copy.caseStudy.roleLabel, pick(project.role)],
          [copy.caseStudy.timelineLabel, pick(project.timeline)],
          [copy.caseStudy.programLabel, pick(project.context)],
          [copy.caseStudy.stackLabel, project.techStack.slice(0, 4).join(' · ')],
        ].map(([label, value]) => (
          <div
            key={label}
            className="rounded-xl border border-border-hairline bg-bg-surface p-5"
          >
            <dt className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-text-muted">
              {label}
            </dt>
            <dd className="mt-1.5 text-sm font-semibold text-text-primary">{value}</dd>
          </div>
        ))}
      </dl>

      {/* Hero Visual Showcase with Interactive Responsive Breakpoint Switcher */}
      <div className="mt-10">
        <JavaraDeviceShowcase project={project} interactive />
      </div>

      {/* Challenge & Design Decisions */}
      <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
        <section
          data-reveal=""
          className="space-y-3 rounded-2xl border border-border-hairline bg-bg-surface p-6 sm:p-8"
        >
          <h2 className="text-2xl font-bold tracking-[-0.02em] text-text-primary">
            {copy.caseStudy.challengeHeading}
          </h2>
          <p className="text-base leading-relaxed text-text-secondary">
            {pick(project.caseStudy.challenge)}
          </p>
        </section>

        <section
          data-reveal=""
          style={staggerDelay(1)}
          className="space-y-3 rounded-2xl border border-border-hairline bg-bg-surface p-6 sm:p-8"
        >
          <h2 className="text-2xl font-bold tracking-[-0.02em] text-text-primary">
            {copy.caseStudy.designHeading}
          </h2>
          <p className="text-base leading-relaxed text-text-secondary">
            {pick(project.caseStudy.designDecisions)}
          </p>
        </section>
      </div>

      {/* Engineering Highlights */}
      <section className="mt-14 space-y-6">
        <h2 className="text-2xl font-bold tracking-[-0.02em] text-text-primary sm:text-3xl">
          {copy.caseStudy.engineeringHeading}
        </h2>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {project.caseStudy.engineeringHighlights.map((item, idx) => (
            <div
              key={item.title.en}
              data-reveal=""
              style={staggerDelay(idx)}
              className="space-y-2 rounded-2xl border border-border-hairline bg-bg-surface p-6"
            >
              <h3 className="text-lg font-bold tracking-[-0.015em] text-text-primary">
                {pick(item.title)}
              </h3>
              <p className="text-sm leading-relaxed text-text-secondary">
                {pick(item.description)}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Responsive Showcase Gallery Breakdown */}
      <section className="mt-14 space-y-6">
        <h2 className="text-2xl font-bold tracking-[-0.02em] text-text-primary sm:text-3xl">
          {copy.caseStudy.galleryHeading}
        </h2>

        <div
          className="parallax-stage-gallery grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4"
          data-parallax-stage="cover"
        >
          {project.media.gallery.map((shot, idx) => {
            const [fromPx, toPx] = GALLERY_PARALLAX[idx % GALLERY_PARALLAX.length] ?? [16, -12];
            return (
              <div
                key={shot.id}
                className="parallax-gallery-layer flex"
                data-parallax="cover-layer"
                data-px-from={String(fromPx)}
                data-px-to={String(toPx)}
                style={parallaxVars(fromPx, toPx)}
              >
                <figure
                  data-reveal=""
                  style={staggerDelay(idx)}
                  className="flex w-full flex-col justify-between overflow-hidden rounded-2xl border border-border-hairline bg-bg-surface"
                >
                  {shot.src ? (
                    <div className="aspect-[16/10] w-full overflow-hidden border-b border-border-hairline bg-javara-paper">
                      <img
                        src={shot.src}
                        alt={pick(shot.title)}
                        width={1008}
                        height={640}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover object-top"
                      />
                    </div>
                  ) : null}
                  <div className="space-y-3 p-6">
                    <Badge variant="default">
                      {shot.variant === 'mobile' ? (
                        <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : (
                        <Monitor className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                      <span>{shot.variant.toUpperCase()}</span>
                    </Badge>
                    <h3 className="text-base font-bold text-text-primary">{pick(shot.title)}</h3>
                    <figcaption className="text-sm leading-relaxed text-text-secondary">
                      {pick(shot.caption)}
                    </figcaption>
                  </div>
                </figure>
              </div>
            );
          })}
        </div>
      </section>

      {/* Outcome + Full Stack */}
      <section className="mt-14 rounded-2xl border border-border-hairline bg-bg-surface p-6 sm:p-8">
        <h2 className="text-2xl font-bold tracking-[-0.02em] text-text-primary">
          {copy.caseStudy.outcomeHeading}
        </h2>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-text-secondary">
          {pick(project.caseStudy.outcome)}
        </p>
        <ul className="mt-6 flex flex-wrap gap-2">
          {project.techStack.map((tech) => (
            <li key={tech}>
              <Badge>{tech}</Badge>
            </li>
          ))}
        </ul>
      </section>

      {/* Closing CTA */}
      <section
        className="parallax-drift mt-14 rounded-3xl bg-contrast-bg px-6 py-12 text-center sm:px-12 sm:py-16"
        data-parallax="drift"
        data-px-from="18"
        data-px-to="-12"
        style={parallaxVars(18, -12)}
      >
        <h2 className="text-[clamp(1.75rem,4vw,2.75rem)] leading-tight font-bold tracking-[-0.025em] text-bg-canvas">
          {copy.caseStudy.ctaHeadingPrefix}
          <span className="font-serif text-[1.15em] font-normal italic text-contrast-accent">
            {copy.caseStudy.ctaHeadingAccent}
          </span>
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-border-hairline sm:text-base">
          {copy.caseStudy.ctaDescription}
        </p>
        <div className="mt-7 flex justify-center">
          <Button asChild size="lg">
            <Link to="/#contact">
              <span>{copy.caseStudy.ctaButton}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </section>
    </article>
  );
}
