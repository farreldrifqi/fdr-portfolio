import { ProjectSpotlight } from '@/components/projects/ProjectSpotlight';
import { PROJECTS } from '@/data/projects';
import { useCopy } from '@/i18n/LanguageContext';
import { parallaxVars } from '@/lib/utils';

/**
 * Architectural boundary between pure project data (`src/data/projects.ts`)
 * and presentation.
 * - v1 (1–2 projects): renders `<ProjectSpotlight />` (full-bleed editorial triptych).
 * - v2 (3+ projects): swap to `<ProjectCarousel projects={PROJECTS} />` without touching any other section.
 */
export function ProjectsSection() {
  const copy = useCopy();

  return (
    <section
      id="work"
      className="w-full overflow-clip bg-bg-canvas py-20 sm:py-24 lg:py-28"
    >
      <div className="w-full px-4 pb-8 sm:px-6 sm:pb-10 lg:px-10 xl:px-14">
        <h2
          className="parallax-drift text-[clamp(2rem,4.5vw,3rem)] leading-[1.1] font-bold tracking-[-0.025em] text-text-primary"
          data-parallax="drift"
          data-px-from="16"
          data-px-to="-12"
          style={parallaxVars(16, -12)}
        >
          {copy.work.headingPrefix}
          <span className="font-serif text-[1.15em] font-normal italic text-accent">
            {copy.work.headingAccent}
          </span>
        </h2>
      </div>

      <div className="space-y-24">
        {PROJECTS.map((project) => (
          <ProjectSpotlight key={project.slug} project={project} />
        ))}
      </div>
    </section>
  );
}
