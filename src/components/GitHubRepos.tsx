import { useEffect, useState } from 'react';
import './GitHubRepos.css';

type GitHubRepo = {
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  fork: boolean;
  archived: boolean;
};

const endpoint =
  'https://api.github.com/users/akshatsri121/repos?sort=updated&per_page=100';

export default function GitHubRepos() {
  const [repositories, setRepositories] = useState<GitHubRepo[]>([]);
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>(
    'loading',
  );

  useEffect(() => {
    const controller = new AbortController();

    fetch(endpoint, {
      headers: {
        Accept: 'application/vnd.github+json',
        'X-GitHub-Api-Version': '2022-11-28',
      },
      signal: controller.signal,
    })
      .then((response) => {
        if (!response.ok) throw new Error('GitHub request failed');
        return response.json() as Promise<GitHubRepo[]>;
      })
      .then((repos) => {
        setRepositories(
          repos
            .filter((repo) => !repo.fork && !repo.archived)
            .sort(
              (left, right) =>
                new Date(right.updated_at).getTime() -
                new Date(left.updated_at).getTime(),
            )
            .slice(0, 4),
        );
        setStatus('ready');
      })
      .catch((error: unknown) => {
        if (error instanceof DOMException && error.name === 'AbortError')
          return;
        setStatus('error');
      });

    return () => controller.abort();
  }, []);

  if (status === 'loading') return <p>Loading projects…</p>;
  if (status === 'error' || !repositories.length)
    return <p>Visit my GitHub profile to see my projects.</p>;
  return (
    <div className="repo-list">
      {repositories.map((repo) => (
        <a
          key={repo.name}
          href={repo.html_url}
          target="_blank"
          rel="noopener noreferrer"
        >
          <strong>{repo.name}</strong>
          <span>{repo.description}</span>
          <small>{repo.language}</small>
        </a>
      ))}
    </div>
  );
}
