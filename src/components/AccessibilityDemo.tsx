import { useState } from 'react';
import { AccessibleCarousel } from './AccessibleCarousel';
import { PaginatedContent } from './PaginatedContent';
import { AccessibleCombobox } from './AccessibleCombobox';
import { LoadMoreContent } from './LoadMoreContent';
import { PWAInstallPrompt } from './PWAInstallPrompt';
import { PWAVerification } from './PWAVerification';
import { useProgressiveEnhancement } from '../hooks/useProgressiveEnhancement';
import { Image, List, ChevronRight, Search } from 'lucide-react';

interface DemoItem {
  id: number;
  title: string;
  description: string;
}

const sampleItems: DemoItem[] = Array.from({ length: 50 }, (_, i) => ({
  id: i + 1,
  title: `Item ${i + 1}`,
  description: `This is a description for item ${i + 1}. It contains relevant information about this particular item.`
}));

const countryOptions = [
  { value: 'us', label: 'United States' },
  { value: 'ca', label: 'Canada' },
  { value: 'uk', label: 'United Kingdom' },
  { value: 'au', label: 'Australia' },
  { value: 'de', label: 'Germany' },
  { value: 'fr', label: 'France' },
  { value: 'jp', label: 'Japan' },
  { value: 'cn', label: 'China' },
  { value: 'in', label: 'India' },
  { value: 'br', label: 'Brazil' }
];

export function AccessibilityDemo() {
  const [selectedCountry, setSelectedCountry] = useState('');
  const { isInteractive, prefersReducedMotion, isOnline } = useProgressiveEnhancement();

  const carouselItems = [
    {
      id: '1',
      title: 'Welcome to Accessible Design',
      content: (
        <div className="flex items-center justify-center h-full bg-gradient-to-br from-blue-500 to-blue-600 text-white p-8">
          <div className="text-center">
            <Image className="w-16 h-16 mx-auto mb-4" />
            <h2 className="text-3xl font-bold mb-2">Welcome to Accessible Design</h2>
            <p className="text-xl">Building inclusive experiences for everyone</p>
          </div>
        </div>
      )
    },
    {
      id: '2',
      title: 'Keyboard Navigation',
      content: (
        <div className="flex items-center justify-center h-full bg-gradient-to-br from-green-500 to-green-600 text-white p-8">
          <div className="text-center">
            <List className="w-16 h-16 mx-auto mb-4" />
            <h2 className="text-3xl font-bold mb-2">Full Keyboard Support</h2>
            <p className="text-xl">Navigate with arrow keys, Enter, and Escape</p>
          </div>
        </div>
      )
    },
    {
      id: '3',
      title: 'Screen Reader Friendly',
      content: (
        <div className="flex items-center justify-center h-full bg-gradient-to-br from-orange-500 to-orange-600 text-white p-8">
          <div className="text-center">
            <Search className="w-16 h-16 mx-auto mb-4" />
            <h2 className="text-3xl font-bold mb-2">Screen Reader Optimized</h2>
            <p className="text-xl">Clear announcements and ARIA labels throughout</p>
          </div>
        </div>
      )
    }
  ];

  return (
    <>
      <PWAInstallPrompt />
      <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Accessible & Inclusive Design Patterns
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl">
            A comprehensive showcase of accessible alternatives to common problematic UI patterns.
            All components feature full keyboard navigation, screen reader support, and progressive enhancement.
          </p>

          {!isOnline && (
            <div className="mt-4 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
              <p className="text-yellow-800 font-medium">
                You're currently offline. Some features may be limited.
              </p>
            </div>
          )}
        </header>

        <div className="space-y-16">
          <section>
            <div className="bg-white rounded-lg shadow-sm p-8">
              <div className="mb-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-2">
                  Accessible Carousel
                </h2>
                <p className="text-gray-600">
                  A fully accessible carousel with keyboard navigation, auto-play controls, and clear announcements.
                  Better than infinite loops with no clear boundaries.
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                    Keyboard Navigation
                  </span>
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                    ARIA Labels
                  </span>
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
                    Auto-play Control
                  </span>
                </div>
              </div>

              <AccessibleCarousel
                items={carouselItems}
                autoPlay={!prefersReducedMotion}
                autoPlayInterval={5000}
              />

              <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                <h3 className="font-semibold text-gray-900 mb-2">Key Features:</h3>
                <ul className="space-y-1 text-sm text-gray-600">
                  <li className="flex items-start gap-2">
                    <ChevronRight className="w-4 h-4 mt-0.5 flex-shrink-0" />
                    <span>Use arrow keys to navigate between slides</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <ChevronRight className="w-4 h-4 mt-0.5 flex-shrink-0" />
                    <span>Screen readers announce current slide and total count</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <ChevronRight className="w-4 h-4 mt-0.5 flex-shrink-0" />
                    <span>Auto-play respects prefers-reduced-motion preference</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <ChevronRight className="w-4 h-4 mt-0.5 flex-shrink-0" />
                    <span>Visible focus indicators and clear controls</span>
                  </li>
                </ul>
              </div>
            </div>
          </section>

          <section>
            <div className="bg-white rounded-lg shadow-sm p-8">
              <div className="mb-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-2">
                  Paginated Content
                </h2>
                <p className="text-gray-600">
                  Clear pagination instead of infinite scroll. Users know where they are and can jump to specific pages.
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                    Clear Boundaries
                  </span>
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                    Keyboard Friendly
                  </span>
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
                    Screen Reader Support
                  </span>
                </div>
              </div>

              <PaginatedContent
                items={sampleItems}
                itemsPerPage={5}
                renderItem={(item) => (
                  <div className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                    <h3 className="font-semibold text-gray-900">{item.title}</h3>
                    <p className="text-gray-600 text-sm mt-1">{item.description}</p>
                  </div>
                )}
              />

              <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                <h3 className="font-semibold text-gray-900 mb-2">Benefits Over Infinite Scroll:</h3>
                <ul className="space-y-1 text-sm text-gray-600">
                  <li className="flex items-start gap-2">
                    <ChevronRight className="w-4 h-4 mt-0.5 flex-shrink-0" />
                    <span>Users can easily return to specific content</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <ChevronRight className="w-4 h-4 mt-0.5 flex-shrink-0" />
                    <span>Better performance with large datasets</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <ChevronRight className="w-4 h-4 mt-0.5 flex-shrink-0" />
                    <span>No unexpected content loading during browsing</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <ChevronRight className="w-4 h-4 mt-0.5 flex-shrink-0" />
                    <span>Predictable navigation and clear progress indication</span>
                  </li>
                </ul>
              </div>
            </div>
          </section>

          <section>
            <div className="bg-white rounded-lg shadow-sm p-8">
              <div className="mb-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-2">
                  Accessible Combobox
                </h2>
                <p className="text-gray-600">
                  A searchable dropdown that follows WAI-ARIA patterns with full keyboard support and clear feedback.
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                    Type-ahead Search
                  </span>
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                    ARIA Compliant
                  </span>
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
                    Keyboard Navigation
                  </span>
                </div>
              </div>

              <div className="max-w-md">
                <AccessibleCombobox
                  id="country-select"
                  label="Select Your Country"
                  options={countryOptions}
                  value={selectedCountry}
                  onChange={setSelectedCountry}
                  placeholder="Search countries..."
                />

                {selectedCountry && (
                  <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded-lg">
                    <p className="text-green-800">
                      Selected: {countryOptions.find(opt => opt.value === selectedCountry)?.label}
                    </p>
                  </div>
                )}
              </div>

              <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                <h3 className="font-semibold text-gray-900 mb-2">Key Features:</h3>
                <ul className="space-y-1 text-sm text-gray-600">
                  <li className="flex items-start gap-2">
                    <ChevronRight className="w-4 h-4 mt-0.5 flex-shrink-0" />
                    <span>Type to filter options in real-time</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <ChevronRight className="w-4 h-4 mt-0.5 flex-shrink-0" />
                    <span>Arrow keys, Enter, Escape, Home, and End support</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <ChevronRight className="w-4 h-4 mt-0.5 flex-shrink-0" />
                    <span>Clear visual feedback for selected and focused items</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <ChevronRight className="w-4 h-4 mt-0.5 flex-shrink-0" />
                    <span>Proper ARIA attributes for screen reader users</span>
                  </li>
                </ul>
              </div>
            </div>
          </section>

          <section>
            <div className="bg-white rounded-lg shadow-sm p-8">
              <div className="mb-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-2">
                  Load More Pattern
                </h2>
                <p className="text-gray-600">
                  User-controlled content loading with clear progress indication. A better alternative to infinite scroll for many use cases.
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                    User Control
                  </span>
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                    Clear Progress
                  </span>
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
                    Focus Management
                  </span>
                </div>
              </div>

              <LoadMoreContent
                items={sampleItems}
                initialCount={5}
                incrementCount={5}
                renderItem={(item) => (
                  <div className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                    <h3 className="font-semibold text-gray-900">{item.title}</h3>
                    <p className="text-gray-600 text-sm mt-1">{item.description}</p>
                  </div>
                )}
              />

              <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                <h3 className="font-semibold text-gray-900 mb-2">Why This Works Better:</h3>
                <ul className="space-y-1 text-sm text-gray-600">
                  <li className="flex items-start gap-2">
                    <ChevronRight className="w-4 h-4 mt-0.5 flex-shrink-0" />
                    <span>Users decide when to load more content</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <ChevronRight className="w-4 h-4 mt-0.5 flex-shrink-0" />
                    <span>No unexpected page jumps or focus loss</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <ChevronRight className="w-4 h-4 mt-0.5 flex-shrink-0" />
                    <span>Screen readers announce new content clearly</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <ChevronRight className="w-4 h-4 mt-0.5 flex-shrink-0" />
                    <span>Better for users with cognitive disabilities</span>
                  </li>
                </ul>
              </div>
            </div>
          </section>

          <section>
            <div className="bg-white rounded-lg shadow-sm p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Progressive Enhancement Status
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 bg-gray-50 rounded-lg">
                  <h3 className="font-semibold text-gray-900 mb-2">Environment</h3>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-center justify-between">
                      <span className="text-gray-600">JavaScript Enabled:</span>
                      <span className="font-medium text-green-600">Yes</span>
                    </li>
                    <li className="flex items-center justify-between">
                      <span className="text-gray-600">Interactive:</span>
                      <span className="font-medium text-green-600">
                        {isInteractive ? 'Yes' : 'Loading...'}
                      </span>
                    </li>
                    <li className="flex items-center justify-between">
                      <span className="text-gray-600">Online:</span>
                      <span className={`font-medium ${isOnline ? 'text-green-600' : 'text-red-600'}`}>
                        {isOnline ? 'Yes' : 'No'}
                      </span>
                    </li>
                  </ul>
                </div>

                <div className="p-4 bg-gray-50 rounded-lg">
                  <h3 className="font-semibold text-gray-900 mb-2">User Preferences</h3>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-center justify-between">
                      <span className="text-gray-600">Reduced Motion:</span>
                      <span className="font-medium">
                        {prefersReducedMotion ? 'Enabled' : 'Disabled'}
                      </span>
                    </li>
                    <li className="flex items-center justify-between">
                      <span className="text-gray-600">IntersectionObserver:</span>
                      <span className="font-medium text-green-600">Supported</span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <h3 className="font-semibold text-blue-900 mb-2">Progressive Enhancement Principles:</h3>
                <ul className="space-y-1 text-sm text-blue-800">
                  <li className="flex items-start gap-2">
                    <ChevronRight className="w-4 h-4 mt-0.5 flex-shrink-0" />
                    <span>Core functionality works without JavaScript</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <ChevronRight className="w-4 h-4 mt-0.5 flex-shrink-0" />
                    <span>Enhanced features layer on top progressively</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <ChevronRight className="w-4 h-4 mt-0.5 flex-shrink-0" />
                    <span>User preferences respected (reduced motion, reduced data)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <ChevronRight className="w-4 h-4 mt-0.5 flex-shrink-0" />
                    <span>Graceful degradation when features unavailable</span>
                  </li>
                </ul>
              </div>
            </div>
          </section>

          <section>
            <PWAVerification />
          </section>
        </div>
      </div>
    </div>
    </>
  );
}
