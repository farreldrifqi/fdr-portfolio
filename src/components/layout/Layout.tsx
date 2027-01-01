import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { CommandPalette } from '@/components/layout/CommandPalette';
import { Footer } from '@/components/layout/Footer';
import { Navbar } from '@/components/layout/Navbar';
import { PageTransition } from '@/components/layout/PageTransition';
import { useCopy } from '@/i18n/LanguageContext';

export function Layout() {
  const copy = useCopy();
  const [commandOpen, setCommandOpen] = useState(false);

  return (
    <div className="flex min-h-dvh flex-col bg-bg-canvas text-text-primary">
      <a
        href="#main-content"
        className="sr-only-focusable fixed top-3 left-3 z-50 rounded-full bg-accent px-4 py-2.5 text-sm font-semibold text-bg-surface shadow-md"
      >
        {copy.skipToContent}
      </a>
      <Navbar onOpenCommand={() => setCommandOpen(true)} />
      <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
        <PageTransition>
          <Outlet />
        </PageTransition>
      </main>
      <Footer />
      <CommandPalette open={commandOpen} onOpenChange={setCommandOpen} />
    </div>
  );
}
