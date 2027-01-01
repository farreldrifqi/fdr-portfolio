import { useEffect } from 'react';

/**
 * Updates `document.title` for SPA route transitions & locale switches (WCAG 2.4.2 Page Titled).
 */
export function useDocumentTitle(title: string): void {
  useEffect(() => {
    if (title) {
      document.title = title;
    }
  }, [title]);
}
