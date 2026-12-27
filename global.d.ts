type SiteConfig = typeof import('./gitprofile.config').default;

/** Injected at build time by vite.config.ts */
declare const CONFIG: SiteConfig;
