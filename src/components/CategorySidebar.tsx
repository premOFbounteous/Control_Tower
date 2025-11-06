// src/components/CategorySidebar.tsx

import type { SidebarCategory } from '../data/types';
import {
  ChartBarIcon,
  ShieldCheckIcon,
  ExclamationTriangleIcon,
  BugAntIcon
} from '@heroicons/react/24/outline';

const getIcon = (id: string) => {
  // ... (same getIcon function as before)
  switch (id) {
    case 'metrics':
      return <ChartBarIcon className="h-5 w-5" />;
    case 'policies':
      return <ShieldCheckIcon className="h-5 w-5" />;
    case 'incidents':
      return <ExclamationTriangleIcon className="h-5 w-5" />;
    case 'risks':
      return <BugAntIcon className="h-5 w-5" />;
    default:
      return <ChartBarIcon className="h-5 w-5" />;
  }
};

// --- UPDATED PROPS ---
interface CategorySidebarProps {
  categories: SidebarCategory[];
  activeCategory: string; // Changed from activeCategoryId
  onSelectCategory: (id: string) => void; // NEW prop
}

export default function CategorySidebar({
  categories,
  activeCategory, // Changed
  onSelectCategory, // NEW
}: CategorySidebarProps) {

  // This is the new description logic from your image
  const getDescription = (id: string) => {
    if (id === 'metrics') {
      return 'Pre-selected and ready to use.';
    }
    return 'Showing all available metrics grouped by standard.';
  };

  return (
    <aside className="w-80 flex-shrink-0 border-r border-gray-200 bg-white p-6">
      <h3 className="text-lg font-semibold text-gray-900">Add Metrics</h3>
      <p className="mt-1 text-sm text-gray-600">
        Select one or more content types, then choose specific items to include.
      </p>
      
      {/* Category List */}
      <nav className="mt-6 space-y-4">
        {categories.map((category) => {
          const isActive = category.id === activeCategory;
          return (
            <a
              key={category.id}
              href="#"
              onClick={(e) => { 
                e.preventDefault();
                onSelectCategory(category.id);
              }}
              
              className={`
                relative flex items-start gap-3 rounded-md p-3
                ${isActive ? 'bg-gray-100' : 'hover:bg-gray-50'}
              `}
            >
             
              {isActive && (
                <div className="absolute left-0 top-0 h-full w-1.5 rounded-l-md bg-gray-900"></div>
              )}
              
              <div className={`flex-shrink-0 ${isActive ? 'text-gray-900' : 'text-gray-600'}`}>
                {getIcon(category.id)}
              </div>
              
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <span className={`text-base font-bold ${isActive ? 'text-gray-900' : 'text-gray-700'}`}>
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
                    {category.count}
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