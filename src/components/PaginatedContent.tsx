import { useState, useRef, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface PaginatedContentProps<T> {
  items: T[];
  itemsPerPage?: number;
  renderItem: (item: T, index: number) => React.ReactNode;
  ariaLabel?: string;
  showPageNumbers?: boolean;
}

export function PaginatedContent<T>({
  items,
  itemsPerPage = 10,
  renderItem,
  ariaLabel = 'Content list',
  showPageNumbers = true
}: PaginatedContentProps<T>) {
  const [currentPage, setCurrentPage] = useState(1);
  const contentRef = useRef<HTMLDivElement>(null);
  const announcerRef = useRef<HTMLDivElement>(null);

  const totalPages = Math.ceil(items.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentItems = items.slice(startIndex, endIndex);

  const goToPage = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
      contentRef.current?.focus();

      if (announcerRef.current) {
        announcerRef.current.textContent = `Page ${page} of ${totalPages} loaded. Showing items ${startIndex + 1} to ${Math.min(endIndex, items.length)} of ${items.length}.`;
      }
    }
  };

  const generatePageNumbers = () => {
    const pages: (number | string)[] = [];
    const maxVisible = 7;

    if (totalPages <= maxVisible) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      pages.push(1);

      if (currentPage > 3) {
        pages.push('...');
      }

      const start = Math.max(2, currentPage - 1);
      const end = Math.min(totalPages - 1, currentPage + 1);

      for (let i = start; i <= end; i++) {
        pages.push(i);
      }

      if (currentPage < totalPages - 2) {
        pages.push('...');
      }

      pages.push(totalPages);
    }

    return pages;
  };

  return (
    <div className="w-full">
      <div
        ref={announcerRef}
        className="sr-only"
        role="status"
        aria-live="polite"
        aria-atomic="true"
      />

      <div
        ref={contentRef}
        tabIndex={-1}
        className="focus:outline-none"
        aria-label={ariaLabel}
      >
        <div className="space-y-4">
          {currentItems.map((item, index) => (
            <div key={startIndex + index}>
              {renderItem(item, startIndex + index)}
            </div>
          ))}
        </div>
      </div>

      {totalPages > 1 && (
        <nav
          className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4"
          aria-label="Pagination navigation"
        >
          <div className="text-sm text-gray-600">
            Showing {startIndex + 1} to {Math.min(endIndex, items.length)} of {items.length} items
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => goToPage(currentPage - 1)}
              disabled={currentPage === 1}
              className="p-2 rounded-lg border border-gray-300 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
              aria-label="Go to previous page"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            {showPageNumbers && (
              <div className="flex gap-1">
                {generatePageNumbers().map((page, index) => (
                  typeof page === 'number' ? (
                    <button
                      key={index}
                      onClick={() => goToPage(page)}
                      className={`min-w-[40px] h-10 px-3 rounded-lg font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                        currentPage === page
                          ? 'bg-blue-600 text-white'
                          : 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-50'
                      }`}
                      aria-label={`Go to page ${page}`}
                      aria-current={currentPage === page ? 'page' : undefined}
                    >
                      {page}
                    </button>
                  ) : (
                    <span key={index} className="px-2 py-2 text-gray-500">
                      {page}
                    </span>
                  )
                ))}
              </div>
            )}

            <button
              onClick={() => goToPage(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="p-2 rounded-lg border border-gray-300 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
              aria-label="Go to next page"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </nav>
      )}
    </div>
  );
}
