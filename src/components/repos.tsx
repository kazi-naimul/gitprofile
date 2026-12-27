import { AiOutlineFork, AiOutlineStar } from 'react-icons/ai';
import { trackClick } from '../lib/analytics';
import { ICONS } from '../lib/icons';
import { useGithubRepos } from '../lib/use-github';

const Repos = () => (
  <ul className="repos">
    {useGithubRepos().map((repo) => (
      <li key={repo.name}>
        <a
          className="card repo"
          href={repo.html_url}
          target="_blank"
          rel="noreferrer"
          onClick={() => trackClick(repo.name)}
        >
          <h3>{repo.name}</h3>
          <p>{repo.description}</p>
          <div className="repo-meta">
            {repo.language && (
              <span>
                <i style={{ background: ICONS[repo.language]?.color }} />
                {repo.language}
              </span>
            )}
            <span aria-label={`${repo.stargazers_count} stars`}>
              <AiOutlineStar aria-hidden="true" /> {repo.stargazers_count}
            </span>
            <span aria-label={`${repo.forks_count} forks`}>
              <AiOutlineFork aria-hidden="true" /> {repo.forks_count}
            </span>
          </div>
        </a>
      </li>
    ))}
  </ul>
);

export default Repos;
