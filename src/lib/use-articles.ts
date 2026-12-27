import { getDevPost, getMediumPost } from '@arifszn/blog-js';
import { useEffect, useState } from 'react';
import { ARTICLES } from './snapshots';

export interface Article {
  title: string;
  link: string;
}

/** Articles from DEV or Medium, starting from the saved snapshot. */
export const useArticles = (): Article[] => {
  const [articles, setArticles] = useState<Article[]>(ARTICLES);

  useEffect(() => {
    const { source, username, limit } = CONFIG.blog;
    if (!username) return;

    const getPosts = source === 'medium' ? getMediumPost : getDevPost;

    getPosts({ user: username })
      .then(
        (posts: Article[]) =>
          posts.length && setArticles(posts.slice(0, limit)),
      )
      .catch((error: unknown) =>
        console.error('Could not load articles', error),
      );
  }, []);

  return articles;
};
