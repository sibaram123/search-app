import React from 'react';

function RepoList({ repos }) {
  return (
    <ul className="space-y-4">
      {repos.map(repo => (
        <li key={repo.id} className="p-4 border rounded">
          <h2 className="text-xl font-semibold">
            <a href={repo.html_url} target="_blank" rel="noopener noreferrer">
              {repo.full_name}
            </a>
          </h2>
          <p>{repo.description}</p>
          <p className="text-sm text-gray-600">⭐ {repo.stargazers_count} | 🧑‍💻 {repo.language}</p>
        </li>
      ))}
    </ul>
  );
}

export default RepoList;