import React from 'react';

const Pagination = ({ page, totalCount, setSearchParams }) => {
  const totalPages = Math.ceil(totalCount / 10);

  const goToPage = (newPage) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setSearchParams((prev) => {
        const newParams = new URLSearchParams(prev);
        newParams.set('page', newPage);
        return newParams;
      });
    }
  };

  const createPageButtons = () => {
    const buttons = [];
    const maxButtons = 5;
    let startPage = Math.max(1, page - Math.floor(maxButtons / 2));
    let endPage = Math.min(totalPages, startPage + maxButtons - 1);

    if (endPage - startPage < maxButtons - 1) {
      startPage = Math.max(1, endPage - maxButtons + 1);
    }

    for (let i = startPage; i <= endPage; i++) {
      buttons.push(
        <button
          key={i}
          onClick={() => goToPage(i)}
          className={`w-10 h-10 mx-1 my-1 rounded-full text-sm font-bold transition-all duration-200 border shadow-sm focus:outline-none  
            ${i === page
              ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white border-transparent'
              : 'bg-white text-indigo-600 border-gray-300 hover:bg-indigo-100 hover:text-indigo-800'}
            sm:w-8 sm:h-8 sm:text-xs
            md:w-10 md:h-10 md:text-sm
            lg:w-12 lg:h-12 lg:text-base`}
        >
          {i}
        </button>
      );
    }
    return buttons;
  };

  return (
    <div className="flex flex-wrap items-center justify-center gap-1 sm:gap-2 py-2 sm:py-4 bg-gray-50 rounded-lg shadow-md mt-6">
      <button
        onClick={() => goToPage(page - 1)}
        disabled={page === 1}
        className="px-2 sm:px-4 py-1 sm:py-2 text-xs sm:text-sm font-bold rounded-lg border bg-white text-indigo-600 border-gray-300 hover:bg-indigo-100 disabled:opacity-50 disabled:cursor-not-allowed transition duration-150 shadow-sm"
      >
        <span className="inline sm:hidden">⬅</span>
        <span className="hidden sm:inline">⬅ Prev</span>
      </button>

      {createPageButtons()}

      <button
        onClick={() => goToPage(page + 1)}
        disabled={page === totalPages}
        className="px-2 sm:px-4 py-1 sm:py-2 text-xs sm:text-sm font-bold rounded-lg border bg-white text-indigo-600 border-gray-300 hover:bg-indigo-100 disabled:opacity-50 disabled:cursor-not-allowed transition duration-150 shadow-sm"
      >
        <span className="inline sm:hidden">➡</span>
        <span className="hidden sm:inline">Next ➡</span>
      </button>
    </div>
  );
};

export default Pagination;