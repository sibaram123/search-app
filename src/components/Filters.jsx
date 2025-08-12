import React from 'react';

function Filters({ language, stars, setSearchParams }) {
  const handleChange = (key, value) => {
    setSearchParams(prev => {
      const newParams = new URLSearchParams(prev);
      newParams.set(key, value);
      newParams.set('page', 1);
      return newParams;
    });
  };

  return (
    <div className="flex gap-4 mb-4">
      <select
        value={language}
        onChange={e => handleChange('language', e.target.value)}
        className="p-2 border rounded"
      >
        <option value="">All Languages</option>
        <option value="javascript">JavaScript</option>
        <option value="python">Python</option>
        <option value="java">Java</option>
      </select>
      <select
        value={stars}
        onChange={e => handleChange('stars', e.target.value)}
        className="p-2 border rounded"
      >
        <option value="">All Stars</option>
        <option value=">100">100+</option>
        <option value=">1000">1000+</option>
        <option value=">5000">5000+</option>
      </select>
    </div>
  );
}

export default Filters;