import { useEffect } from 'react';

/**
 * Updates document title and meta description per route for accessible SPA navigation & SEO.
 */
export function useDocumentTitle(title, description) {
  useEffect(() => {
    if (title) {
      document.title = title;
    }
    if (description) {
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) {
        metaDesc.setAttribute('content', description);
      }
    }
  }, [title, description]);
}
