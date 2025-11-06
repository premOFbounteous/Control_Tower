import { ChartBarIcon } from '@heroicons/react/24/outline';
import type { CategoryID } from '../pages/AddMetricsPage'; // Isko hum AddMetricsPage se export karenge

// Naya type
export type ViewMode = CategoryID | 'recommended' | 'browseAll';

interface TopCardsProps {
  activeView: ViewMode;
  onSelectView: (view: ViewMode) => void;
}

export default function TopCards({ activeView, onSelectView }: TopCardsProps) {
  
  // Helper function to get active styles
  const getCardClasses = (view: ViewMode) => {
    return activeView === view
      ? 'border-blue-600 ring-1 ring-blue-600' // Active state
      : 'border-gray-200 hover:border-gray-400'; // Default state
  };

  return (
    <div className="mb-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
      {/* Card 1: Recommended List (Button) */}
      <button
        onClick={() => onSelectView('recommended')}
        className={`relative rounded-lg border bg-white p-4 text-left transition-all ${getCardClasses('recommended')}`}
      >
        <div className="flex items-center gap-3">
          <span className="text-xl font-bold text-gray-800">#</span>
          <div>
            <h3 className="font-semibold text-gray-900">Recommended List</h3>
            <p className="text-sm text-gray-600">24 Metrics, 4 Policies</p>
          </div>
        </div>
        {activeView === 'recommended' && (
          <div className="absolute left-0 top-0 h-full w-1.5 rounded-l-md bg-blue-600"></div>
        )}
      </button>

      {/* Card 2: Browse All (Button) */}
      <button
        onClick={() => onSelectView('browseAll')}
        className={`relative rounded-lg border bg-white p-4 text-left transition-all ${getCardClasses('browseAll')}`}
      >
        <div className="flex items-center gap-3">
          <ChartBarIcon className="h-5 w-5 text-gray-600" />
          <div>
            <h3 className="font-semibold text-gray-900">Browse All</h3>
            <p className="text-sm text-gray-600">Add your preferred metrics</p>
          </div>
        </div>
        {activeView === 'browseAll' && (
          <div className="absolute left-0 top-0 h-full w-1.5 rounded-l-md bg-blue-600"></div>
        )}
      </button>
    </div>
  );
}