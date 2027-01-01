import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { useCopy } from '@/i18n/LanguageContext';

export function NotFoundPage() {
  const copy = useCopy();
  useDocumentTitle(copy.meta.notFoundTitle);

  return (
    <section className="mx-auto flex min-h-[65dvh] max-w-3xl flex-col items-center justify-center px-4 pt-32 pb-20 text-center sm:px-8">
      <h1 className="text-[clamp(2.5rem,7vw,4.5rem)] leading-[1.05] font-extrabold tracking-[-0.035em] text-text-primary">
        {copy.notFound.headingPrefix}
        <span className="font-serif text-[1.15em] font-normal italic text-accent">
          {copy.notFound.headingAccent}
        </span>
      </h1>
      <p className="mt-4 max-w-md text-base leading-relaxed text-text-secondary">
        {copy.notFound.description}
      </p>
      <div className="mt-8">
        <Button asChild size="lg">
          <Link to="/">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>{copy.notFound.backHome}</span>
          </Link>
        </Button>
      </div>
    </section>
  );
}
