import React, { useState, useEffect } from 'react';

function SearchBar({ query, setSearchParams }) {
  const [searchInput, setSearchInput] = useState(query);

  useEffect(() => {
    const debounce = setTimeout(() => {
      setSearchParams(prev => {
        const newParams = new URLSearchParams(prev);
        newParams.set('q', searchInput);
        newParams.set('page', 1);
        return newParams;
      });
    }, 500);
    return () => clearTimeout(debounce);
  }, [searchInput]);

  return (
    <input
      type="text"
      value={searchInput}
      onChange={e => setSearchInput(e.target.value)}
      className="w-full p-2 border rounded mb-4"
      placeholder="Search repositories..."
    />
  );
}

export default SearchBar;