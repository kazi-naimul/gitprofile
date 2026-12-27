import { FaDev, FaGithub, FaLinkedin, FaMedium } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import Analytics from './components/analytics';
import RiverNight from './components/river-night';
import Projects from './components/projects';
import Repos from './components/repos';
import Timeline from './components/timeline';
import { ICONS } from './lib/icons';
import { useArticles } from './lib/use-articles';

const { intro, approach, social, resume, skills, github } = CONFIG;

const profiles = [
  {
    label: 'GitHub',
    icon: FaGithub,
    href: `https://github.com/${github.username}`,
  },
  {
    label: 'LinkedIn',
    icon: FaLinkedin,
    href: `https://www.linkedin.com/in/${social.linkedin}`,
  },
  { label: 'X', icon: FaXTwitter, href: `https://x.com/${social.twitter}` },
  { label: 'DEV', icon: FaDev, href: `https://dev.to/${social.dev}` },
  {
    label: 'Medium',
    icon: FaMedium,
    href: `https://medium.com/@${social.medium}`,
  },
];

const Profiles = () => (
  <ul className="profiles">
    {profiles.map(({ label, icon: Icon, href }) => (
      <li key={label}>
        <a href={href} target="_blank" rel="noreferrer" aria-label={label}>
          <Icon aria-hidden="true" />
        </a>
      </li>
    ))}
  </ul>
);

const App = () => {
  const articles = useArticles();

  return (
    <div>
      <Analytics id={CONFIG.googleAnalytics.id} />

      <header className="bar">
        <a className="bar-name" href="#top">
          <span className="photo">
            <img
              src={`https://github.com/${github.username}.png?size=224`}
              alt=""
            />
          </span>
          {intro.name}
        </a>
        <nav aria-label="Main">
          <a href="#experience">Experience</a>
          <a href="#open-source">Open source</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main id="top">
        <section className="hero">
          <span className="photo photo-large">
            <img
              src={`https://github.com/${github.username}.png?size=224`}
              alt={intro.name}
            />
          </span>
          <h1>{intro.name}</h1>
          <p className="lead">{intro.text}</p>
          <div className="actions">
            <a className="button" href={`mailto:${social.email}`}>
              Email me
            </a>
            {resume.fileUrl && (
              <a
                className="button button-quiet"
                href={resume.fileUrl}
                target="_blank"
                rel="noreferrer"
              >
                View resume
              </a>
            )}
          </div>
          <RiverNight />
          <p className="hint">Tap or click anywhere for more fireflies</p>
        </section>

        <section className="block split" id="approach">
          <h2>How I work</h2>
          <ul className="approach">
            {approach.map(({ title, text }) => (
              <li key={title}>
                <h3>{title}</h3>
                <p className="muted">{text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="block">
          <h2>Tech stack</h2>
          <ul className="stack">
            {skills.map((skill) => {
              const Icon = ICONS[skill]?.icon;
              return (
                <li className="card" key={skill}>
                  {Icon && <Icon aria-hidden="true" />}
                  {skill}
                </li>
              );
            })}
          </ul>
        </section>

        <section className="block split" id="experience">
          <h2>Experience and education</h2>
          <Timeline />
        </section>

        <section className="block" id="open-source">
          <div className="block-head">
            <h2>Open source</h2>
            <a
              href={`https://github.com/${github.username}?tab=repositories`}
              target="_blank"
              rel="noreferrer"
            >
              See all on GitHub
            </a>
          </div>
          <Repos />
        </section>

        <section className="block split" id="projects">
          <h2>Other projects</h2>
          <Projects />
        </section>

        <section className="block split" id="writing">
          <h2>Articles</h2>
          <ul className="articles">
            {articles.map((article) => (
              <li key={article.link}>
                <a href={article.link} target="_blank" rel="noreferrer">
                  {article.title}
                </a>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <footer className="contact" id="contact">
        <h2>Get in touch</h2>
        <a className="email" href={`mailto:${social.email}`}>
          {social.email}
        </a>
        <Profiles />
        <p className="muted">
          Started from{' '}
          <a href="https://github.com/arifszn/gitprofile">GitProfile</a>
        </p>
      </footer>
    </div>
  );
};

export default App;
