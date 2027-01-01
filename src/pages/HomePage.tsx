import { CapabilitiesSection } from '@/components/sections/CapabilitiesSection';
import { ContactSection } from '@/components/sections/ContactSection';
import { HeroSection } from '@/components/sections/HeroSection';
import { ManifestoSection } from '@/components/sections/ManifestoSection';
import { ProjectsSection } from '@/components/sections/ProjectsSection';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { useCopy } from '@/i18n/LanguageContext';

export function HomePage() {
  const copy = useCopy();
  useDocumentTitle(copy.meta.homeTitle);

  return (
    <>
      <HeroSection />
      <ManifestoSection />
      <ProjectsSection />
      <CapabilitiesSection />
      <ContactSection />
    </>
  );
}
