import type { Article } from './use-articles';
import type { Repo } from './use-github';

/**
 * Shown straight away and replaced by live data when it arrives, so the page
 * is complete even if GitHub or DEV is down or rate limited.
 */
const repo = (
  name: string,
  description: string | null,
  stargazers_count: number,
  forks_count: number,
  language: string,
): Repo => ({
  name,
  description,
  stargazers_count,
  forks_count,
  language,
  html_url: `https://github.com/kazi-naimul/${name}`,
});

export const REPOS: Repo[] = [
  repo(
    'node-express-mysql-boilerplate',
    'A boilerplate for any enterprise rest api or service with Node.js, Express and Sequelize ORM for mysql, postgresql or others.',
    86,
    28,
    'JavaScript',
  ),
  repo(
    'typescript-express-mysql-boilerplate',
    'A boilerplate for any enterprise rest api or service with Node.js-typescript, Express and Sequelize ORM for mysql, postgresql or others.',
    54,
    20,
    'TypeScript',
  ),
  repo(
    'rabbitmq',
    'RabbitMQ Helper: Simplifying RabbitMQ integration in Node.js. Easily connect, publish messages, and consume with easy retry mechanism.',
    12,
    1,
    'TypeScript',
  ),
  repo(
    'floating-whatsapp',
    'This is a simple Floating Whatsapp chat head plugin made with javasctipt and jquery.',
    6,
    1,
    'JavaScript',
  ),
  repo(
    'fastAPI-boilerplate',
    'FastAPI boilerplate for industry level application',
    2,
    1,
    'Python',
  ),
  repo('file-sharing-api-server', null, 0, 1, 'JavaScript'),
];

export const ARTICLES: Article[] = [
  {
    title: 'Simplify RabbitMQ Integration in Node.js with @kazinaimul/rabbitmq',
    link: 'https://dev.to/kazinaimul/rabbitmq-helper-package-simplifying-rabbitmq-integration-in-nodejs-1mh1',
  },
  {
    title: 'Boilerplate for Typescript-Express with sequelize ORM',
    link: 'https://dev.to/kazinaimul/boilerplate-for-typescript-express-with-sequelize-orm-3eeg',
  },
  {
    title: 'Boilerplate for Node-Express with sequelize ORM',
    link: 'https://dev.to/kazinaimul/boilerplate-for-node-express-with-sequelize-orm-a6n',
  },
];
