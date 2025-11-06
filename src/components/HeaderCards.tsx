// src/components/HeaderCards.tsx
import { ChartBarIcon } from '@heroicons/react/24/outline';
// Yeh types hum AddMetricsPage se import karenge
import type { ViewMode } from '../pages/AddMetricsPage'; 

interface HeaderCardsProps {
  activeView: ViewMode;
  onSelectView: (view: ViewMode) => void;
}

export default function HeaderCards({ activeView, onSelectView }: HeaderCardsProps) {
  
  // Active state ke liye helper
  const getCardClasses = (view: ViewMode) => {
    // "Browse All" card ke liye
    if (view === 'browseAll') {
      return activeView === 'browseAll'
        ? 'border-blue-600 ring-1 ring-blue-600' // Active
        : 'border-gray-300 hover:border-gray-400'; // Default
    }
    // "Recommended" card ke liye (jiska border nahi hai)
    if (view === 'recommended') {
      return activeView === 'recommended'
        ? 'ring-1 ring-blue-600 rounded-md shadow-md' // Active
        : 'hover:shadow-md rounded-md'; // Default
    }
    return '';
  };

  return (
    <div className="flex gap-6">
      {/* Card 1: Recommended List (Clickable) */}
      <button
        onClick={() => onSelectView('recommended')}
        className={`flex items-center gap-3 p-4 text-left transition ${getCardClasses('recommended')}`}
      >
        <span className="text-2xl font-bold text-gray-800">#</span>
        <div>
          <h3 className="font-semibold text-gray-900">Recommended List</h3>
          <p className="text-sm text-gray-600">24 Metrics, 4 Policies</p>
        </div>
      </button>

      {/* Card 2: Browse All (Clickable) */}
      <button
        onClick={() => onSelectView('browseAll')}
        className={`flex items-center gap-3 rounded-md border bg-white p-4 text-left transition ${getCardClasses('browseAll')}`}
      >
        <ChartBarIcon className="h-5 w-5 text-gray-600" />
        <div>
          <h3 className="font-semibold text-gray-900">Browse All</h3>
          <p className="text-sm text-gray-600">Add your preferred metrics</p>
        </div>
      </button>
    </div>
  );
}