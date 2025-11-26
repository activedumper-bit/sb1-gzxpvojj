import { useState, useRef } from 'react';
import { Loader2 } from 'lucide-react';

interface LoadMoreContentProps<T> {
  items: T[];
  initialCount?: number;
  incrementCount?: number;
  renderItem: (item: T, index: number) => React.ReactNode;
  ariaLabel?: string;
  loadingText?: string;
  loadMoreText?: string;
  allLoadedText?: string;
}

export function LoadMoreContent<T>({
  items,
  initialCount = 10,
  incrementCount = 10,
  renderItem,
  ariaLabel = 'Content list',
  loadingText = 'Loading more items...',
  loadMoreText = 'Load more',
  allLoadedText = 'All items loaded'
}: LoadMoreContentProps<T>) {
  const [displayCount, setDisplayCount] = useState(initialCount);
  const [isLoading, setIsLoading] = useState(false);
  const announcerRef = useRef<HTMLDivElement>(null);
  const loadButtonRef = useRef<HTMLButtonElement>(null);

  const visibleItems = items.slice(0, displayCount);
  const hasMore = displayCount < items.length;

  const loadMore = async () => {
    setIsLoading(true);

    await new Promise(resolve => setTimeout(resolve, 300));

    const newCount = Math.min(displayCount + incrementCount, items.length);
    const itemsLoaded = newCount - displayCount;

    setDisplayCount(newCount);
    setIsLoading(false);

    if (announcerRef.current) {
      announcerRef.current.textContent = `${itemsLoaded} more items loaded. ${newCount} of ${items.length} items shown. ${
        newCount < items.length ? 'More items available.' : 'All items loaded.'
      }`;
    }

    if (newCount < items.length) {
      setTimeout(() => {
        loadButtonRef.current?.focus();
      }, 100);
    }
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

      <div aria-label={ariaLabel}>
        <div className="space-y-4">
          {visibleItems.map((item, index) => (
            <div key={index}>{renderItem(item, index)}</div>
          ))}
        </div>
      </div>

      <div className="mt-8 flex flex-col items-center gap-4">
        <div className="text-sm text-gray-600">
          Showing {displayCount} of {items.length} items
        </div>

        {hasMore ? (
          <button
            ref={loadButtonRef}
            onClick={loadMore}
            disabled={isLoading}
            className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors font-medium"
            aria-label={isLoading ? loadingText : loadMoreText}
          >
            {isLoading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                <span>{loadingText}</span>
              </>
            ) : (
              <span>{loadMoreText}</span>
            )}
          </button>
        ) : (
          <div
            className="text-sm font-medium text-green-600"
            role="status"
            aria-live="polite"
          >
            {allLoadedText}
          </div>
        )}
      </div>
    </div>
  );
}
