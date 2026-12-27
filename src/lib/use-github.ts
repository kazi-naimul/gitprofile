import axios from 'axios';
import { useEffect, useState } from 'react';
import { REPOS } from './snapshots';

export interface Repo {
  name: string;
  html_url: string;
  description: string | null;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
}

const { github } = CONFIG.projects;

const buildUrl = (): string => {
  const { sortBy, limit, exclude } = github.automatic;
  const manual: string[] = github.manual.projects;

  const query =
    github.mode === 'manual'
      ? manual.map((repo) => `repo:${repo}`).join('+')
      : [
          `user:${CONFIG.github.username}`,
          `fork:${!exclude.forks}`,
          ...exclude.projects.map((repo) => `-repo:${repo}`),
        ].join('+');

  return `https://api.github.com/search/repositories?q=${query}&sort=${sortBy}&per_page=${limit}`;
};

/** Repositories from GitHub, starting from the saved snapshot. */
export const useGithubRepos = (): Repo[] => {
  const [repos, setRepos] = useState<Repo[]>(REPOS);

  useEffect(() => {
    if (!github.display) return;

    axios
      .get<{ items: Repo[] }>(buildUrl())
      .then(({ data }) => data.items?.length && setRepos(data.items))
      .catch((error) => console.error('Could not load GitHub projects', error));
  }, []);

  return repos;
};
