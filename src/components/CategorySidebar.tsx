// src/components/CategorySidebar.tsx

// src/components/CategorySidebar.tsx
import type { SidebarCategory } from '../data/types';
import { ChartBarIcon } from '@heroicons/react/24/outline';
import type { ViewMode } from './TopCards'; // Naya type import karein

// ... getIcon function wahi rahega ...
const getIcon = (id: string) => {
  switch (id) {
    case 'metrics':
      return <span className="text-xl font-bold text-gray-700">#</span>;
    case 'policies':
    case 'incidents':
    case 'risks':
      return <ChartBarIcon className="h-5 w-5 text-gray-600" />;
    default:
      return <ChartBarIcon className="h-5 w-5 text-gray-600" />;
  }
};

// Props update karein
interface CategorySidebarProps {
  categories: SidebarCategory[];
  activeView: ViewMode; // activeCategory se activeView
  onSelectCategory: (id: string) => void;
}

export default function CategorySidebar({
  categories,
  activeView, // activeCategory se activeView
  onSelectCategory,
}: CategorySidebarProps) {
  
  const getDescription = (id: string) => {
    // ... (same getDescription function)
    if (id === 'metrics') {
      return 'Pre-selected and ready to use.';
    }
    return 'Showing all available metrics grouped by standard.';
  };

  return (
    <aside className="w-80 flex-shrink-0 border-r border-gray-200 bg-white p-6 overflow-y-auto">
      <nav className="mt-6 space-y-4">
        {categories.map((category) => {
          // Logic update karein
          const isActive = category.id === activeView;
          return (
            <a
              key={category.id}
              href="#"
              onClick={(e) => {
                e.preventDefault();
                onSelectCategory(category.id);
              }}
              className={`
                relative flex items-start gap-4 rounded-md p-3
                ${isActive ? 'bg-gray-50' : 'hover:bg-gray-50'}
              `}
            >
              {isActive && (
                <div className="absolute left-0 top-0 h-full w-1.5 rounded-l-md bg-gray-900"></div>
              )}
              {/* ... (baaki ka JSX wahi rahega) ... */}
              <div className={`flex-shrink-0 pt-0.5 ${isActive ? 'text-gray-900' : 'text-gray-600'}`}>
                {getIcon(category.id)}
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <span className={`text-sm font-bold ${isActive ? 'text-gray-900' : 'text-gray-800'}`}>
                    {category.name}
                  </span>
                  <span
                    className={`
                      rounded px-2 py-0.5 text-xs font-bold
                      ${
                        isActive
                          ? 'bg-gray-900 text-white'
                          : 'bg-gray-200 text-gray-700'
                      }
                    `}
                  >
                    {category.count === 0 ? '00' : category.count} 
                  </span>
                </div>
                <p className="mt-1 text-sm text-gray-600">
                  {getDescription(category.id)}
                </p>
              </div>
            </a>
          );
        })}
      </nav>
    </aside>
  );
}