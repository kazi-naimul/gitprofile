type Gtag = (command: 'event', name: string, params: object) => void;

export const trackClick = (name: string): void => {
  (window as { gtag?: Gtag }).gtag?.('event', 'Click project', {
    project: name,
  });
};
