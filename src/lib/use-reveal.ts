import { useEffect } from 'react';

/** Adds `is-visible` to each [data-reveal] element as it scrolls into view. */
export const useReveal = (): void => {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        }),
      { rootMargin: '0px 0px -12% 0px' },
    );

    document
      .querySelectorAll('[data-reveal]')
      .forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);
};
