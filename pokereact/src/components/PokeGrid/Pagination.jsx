import React, { useState, useRef, useEffect } from 'react';

const Pagination = ({
  offset,
  limit,
  totalPokemonCount,
  onNextPage,
  onPreviousPage,
  onGoToPage,
}) => {
  const totalPages = Math.ceil(totalPokemonCount / limit);
  const currentPage = Math.floor(offset / limit) + 1;

  const [showManualInput, setShowManualInput] = useState(false);
  const [manualInputValue, setManualInputValue] = useState('');

  const popupRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (popupRef.current && !popupRef.current.contains(event.target)) {
        setShowManualInput(false);
        setManualInputValue('');
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [popupRef]);

  const isPreviousDisabled = currentPage === 1;
  const isNextDisabled = currentPage === totalPages;

  const getPageNumbers = () => {
    const pages = [];
    if (totalPages <= 5) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
      return pages;
    }
    if (currentPage <= 2) {
      pages.push(1, 2, '...', totalPages - 1, totalPages);
    } else if (totalPages - 1 <= currentPage) {
      pages.push(1, 2, '...', totalPages - 1, totalPages);
    } else {
      pages.push(1, 2, '...', currentPage, '...', totalPages - 1, totalPages);
    }
    if (currentPage === 3) {
      pages.splice(2, 1);
    }
    if (currentPage === totalPages - 2) {
      pages.splice(4, 1);
    }
    const uniquePages = [];
    pages.forEach((page) => {
      const last = uniquePages[uniquePages.length - 1];
      if (last !== '...' || page !== '...') {
        uniquePages.push(page);
      }
    });
    return uniquePages;
  };

  const pageNumbers = getPageNumbers();

  const handlePageClick = (pageNumber) => {
    if (pageNumber === '...') {
      setShowManualInput(true);
    } else {
      onGoToPage(pageNumber);
      setShowManualInput(false);
      setManualInputValue('');
    }
  };

  const handleManualGo = () => {
    let page = parseInt(manualInputValue);
    if (isNaN(page) || page <= 0) {
      page = 1;
    } else if (page > totalPages) {
      page = totalPages;
    }
    onGoToPage(page);
    setShowManualInput(false);
    setManualInputValue('');
  };

  const handleInputChange = (e) => {
    const value = e.target.value.replace(/[^0-9]/g, '').slice(0, 3);
    setManualInputValue(value);
  };

  return (
    <div className="relative flex justify-center items-center mt-1 space-x-2 md:space-x-4">
      <button
        onClick={onPreviousPage}
        disabled={isPreviousDisabled}
        className={`px-3 md:px-6 py-2 rounded-full font-semibold transition ${
          isPreviousDisabled
            ? 'bg-gray-300 dark:bg-gray-700 text-gray-500 cursor-not-allowed'
            : 'bg-blue-500 hover:bg-blue-600 text-white shadow-md'
        }`}
      >
        Anterior
      </button>
      {pageNumbers.map((page, index) => (
        <button
          key={index}
          onClick={() => handlePageClick(page)}
          className={`px-3 md:px-4 py-2 rounded-full font-semibold transition ${
            page === '...' ? 'cursor-default' : ''
          } ${
            page === currentPage
              ? 'bg-blue-500 text-white'
              : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-200 hover:bg-gray-300 dark:hover:bg-gray-600'
          }`}
        >
          {page}
        </button>
      ))}
      <button
        onClick={onNextPage}
        disabled={isNextDisabled}
        className={`px-3 md:px-6 py-2 rounded-full font-semibold transition ${
          isNextDisabled
            ? 'bg-gray-300 dark:bg-gray-700 text-gray-500 cursor-not-allowed'
            : 'bg-blue-500 hover:bg-blue-600 text-white shadow-md'
        }`}
      >
        Siguiente
      </button>

      {showManualInput && (
        <div
          ref={popupRef}
          className="absolute -top-16 md:-top-14 bg-white dark:bg-gray-700 p-4 rounded-lg shadow-xl flex flex-col items-center space-y-2 z-50"
        >
          <input
            type="text"
            value={manualInputValue}
            onChange={handleInputChange}
            className="w-24 text-center px-2 py-1 rounded border dark:border-gray-600"
            placeholder="Página"
          />
          <button
            onClick={handleManualGo}
            className="bg-blue-500 text-white px-4 py-1 rounded hover:bg-blue-600 transition"
          >
            Ir
          </button>
        </div>
      )}
    </div>
  );
};

export default Pagination;