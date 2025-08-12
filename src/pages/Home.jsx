import React, { useEffect, useState } from 'react';
import axios from 'axios';
import SearchBar from '../components/SearchBar';
import Filters from '../components/Filters';
import RepoList from '../components/RepoList';
import Pagination from '../components/Pagination';
import { useSearchParams } from 'react-router-dom';

function Home() {
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [totalCount, setTotalCount] = useState(0);

  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get('q') || 'react';
  const language = searchParams.get('language') || '';
  const stars = searchParams.get('stars') || '';
  const page = parseInt(searchParams.get('page') || '1');

  useEffect(() => {
    const fetchRepos = async () => {
      setLoading(true);
      setError(null);
      try {
        const lang = language ? `+language:${language}` : '';
        const star = stars ? `+stars:${stars}` : '';
        const created = '+created:>2022-01-01';
        const url = `https://api.github.com/search/repositories?q=${query}${lang}${star}${created}&sort=stars&order=desc&page=${page}&per_page=10`;
        const res = await axios.get(url);
        setRepos(res.data.items);
        setTotalCount(res.data.total_count);
      } catch (err) {
        setError('Failed to fetch repositories.');
      } finally {
        setLoading(false);
      }
    };
    fetchRepos();
  }, [query, language, stars, page]);

  return (
    <div className="p-4 sm:p-6 lg:p-10 max-w-7xl mx-auto bg-gradient-to-br from-slate-100 to-blue-50 min-h-screen">
      <h1 className="text-3xl font-extrabold text-center text-indigo-600 mb-10">🔍 GitHub Repository </h1>
      <div className="bg-white shadow-2xl rounded-2xl p-8 border-gray-300 border-indigo-100">
        <SearchBar query={query} setSearchParams={setSearchParams} />
        <Filters language={language} stars={stars} setSearchParams={setSearchParams} />
        {loading && <div className="text-center text-indigo-500 py-6 animate-pulse text-lg-2xl font-medium">Loading repositories...</div>}
        {error && <div className="text-red-600 text-center font-semibold py-4">{error}</div>}
        {!loading && repos.length === 0 && (
          <div className="text-center text-gray-600 py-6 text-lg-2xl">No repositories found. Try different search terms or filters.</div>
        )}
        <RepoList repos={repos} />
        <div className="mt-8">
          <Pagination page={page} totalCount={totalCount} setSearchParams={setSearchParams} />
        </div>
      </div>
    </div>
  );
}

export default Home;