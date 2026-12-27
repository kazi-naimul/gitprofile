import { SiGoogleplay, SiNpm } from 'react-icons/si';
import { trackClick } from '../lib/analytics';

type Project = {
  title: string;
  kind: string;
  description: string;
  link: string;
  imageUrl?: string;
};

const Logo = ({ project }: { project: Project }) => {
  if (project.imageUrl) {
    return <img src={project.imageUrl} alt="" width="28" height="28" />;
  }
  return project.link.includes('npmjs.com') ? <SiNpm /> : <SiGoogleplay />;
};

const Projects = () => (
  <ul className="projects">
    {(CONFIG.projects.external.projects as Project[]).map((project) => (
      <li key={project.title}>
        <a
          className="project"
          href={project.link}
          target="_blank"
          rel="noreferrer"
          onClick={() => trackClick(project.title)}
        >
          <span className="project-logo" aria-hidden="true">
            <Logo project={project} />
          </span>
          <span>
            <strong>{project.title}</strong>{' '}
            <span className="muted">{project.kind}</span>
            <span className="project-text">{project.description}</span>
          </span>
        </a>
      </li>
    ))}
  </ul>
);

export default Projects;
