import type { IconType } from 'react-icons';
import {
  SiDocker,
  SiGit,
  SiJavascript,
  SiKubernetes,
  SiLaravel,
  SiMongodb,
  SiMysql,
  SiNodedotjs,
  SiPhp,
  SiPostgresql,
  SiPython,
  SiRabbitmq,
  SiReact,
  SiTypescript,
} from 'react-icons/si';

export const ICONS: Record<string, { icon: IconType; color: string }> = {
  PHP: { icon: SiPhp, color: '#9aa0e0' },
  Laravel: { icon: SiLaravel, color: '#ff5a4f' },
  JavaScript: { icon: SiJavascript, color: '#f7df1e' },
  TypeScript: { icon: SiTypescript, color: '#4c9be8' },
  'Node.js': { icon: SiNodedotjs, color: '#6cc24a' },
  'React.js': { icon: SiReact, color: '#61dafb' },
  Python: { icon: SiPython, color: '#5aa2dc' },
  MySQL: { icon: SiMysql, color: '#5fa8c4' },
  PostgreSQL: { icon: SiPostgresql, color: '#6f9fe0' },
  MongoDB: { icon: SiMongodb, color: '#4fbf60' },
  RabbitMQ: { icon: SiRabbitmq, color: '#ff7a33' },
  Git: { icon: SiGit, color: '#f4633f' },
  Docker: { icon: SiDocker, color: '#3fa7f5' },
  Kubernetes: { icon: SiKubernetes, color: '#5c8df0' },
};
