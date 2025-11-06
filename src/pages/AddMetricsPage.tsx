// import { useState, useEffect } from 'react';
// import { MagnifyingGlassIcon } from '@heroicons/react/24/outline';
// import rawData from '../data/dummyData.json';
// import type { AppData } from '../data/types'; 
// import CategorySidebar from '../components/CategorySidebar';
// import MetricList from '../components/MetricList';
// import PolicyList from '../components/PolicyList';
// import IncidentList from '../components/IncidentList'; 
// import RiskList from '../components/RiskList'; 
// import SelectionFooter from '../components/SelectionFooter';

// const data: AppData = rawData;

// // A type-safe helper for category IDs
// type CategoryID = 'metrics' | 'policies' | 'incidents' | 'risks';

// export default function AddMetricsPage() {

//   const [activeCategory, setActiveCategory] = useState<CategoryID>('metrics');
  
//   const [selections, setSelections] = useState<Record<CategoryID, Set<string>>>({
//     metrics: new Set(),
//     policies: new Set(),
//     incidents: new Set(),
//     risks: new Set(),
//   });
  
//   const [searchTerm, setSearchTerm] = useState('');

//   const [debouncedSearchTerm, setDebouncedSearchTerm] = useState(searchTerm);

//   useEffect(() => {
//     const handler = setTimeout(() => setDebouncedSearchTerm(searchTerm), 300);
//     return () => clearTimeout(handler);
//   }, [searchTerm]);

//   const handleToggleItem = (category: CategoryID, id: string) => {
//     setSelections(prev => {
//       const newCategorySet = new Set(prev[category]);
//       if (newCategorySet.has(id)) {
//         newCategorySet.delete(id);
//       } else {
//         newCategorySet.add(id);
//       }
//       return {
//         ...prev,
//         [category]: newCategorySet,
//       };
//     });
//   };

//   const handleSelectAll = () => {
//     let allIds: string[] = [];
//     if (activeCategory === 'metrics') {
//       allIds = data.metricGroups.flatMap(g => g.metrics.map(m => m.id));
//     } else if (activeCategory === 'policies') {
//       allIds = data.policyGroups.flatMap(g => g.policies.map(p => p.id));
//     } else if (activeCategory === 'incidents') {
//       allIds = data.incidentGroups.flatMap(g => g.incidents.map(i => i.id));
//     } else if (activeCategory === 'risks') { 
//       allIds = data.riskGroups.flatMap(g => g.risks.map(r => r.id));
//     }
    
//     setSelections(prev => ({
//       ...prev,
//       [activeCategory]: new Set(allIds),
//     }));
//   };

//   const handleUnselectAll = () => {
//     setSelections(prev => ({
//       ...prev,
//       [activeCategory]: new Set(),
//     }));
//   };
  
//   const totalSelectedCount = Object.values(selections).reduce((acc, currentSet) => acc + currentSet.size, 0);

// const renderActiveList = () => {
//     switch (activeCategory) {
//       case 'metrics':
//         return (
//           <MetricList
//             groups={data.metricGroups}
//             selectedMetrics={selections.metrics}
//             onToggleMetric={(id) => handleToggleItem('metrics', id)}
//           />
//         );
//       case 'policies':
//         return (
//           <PolicyList
//             groups={data.policyGroups}
//             selectedPolicies={selections.policies}
//             onTogglePolicy={(id) => handleToggleItem('policies', id)}
//           />
//         );
//       case 'incidents': 
//         return (
//           <IncidentList
//             groups={data.incidentGroups}
//             selectedIncidents={selections.incidents}
//             onToggleIncident={(id) => handleToggleItem('incidents', id)}
//           />
//         );
//       case 'risks': 
//         return (
//           <RiskList
//             groups={data.riskGroups}
//             selectedRisks={selections.risks}
//             onToggleRisk={(id) => handleToggleItem('risks', id)}
//           />
//         );
//       default:
//         return null;
//     }
//   };

//   return (
//     <div className="flex h-screen bg-white">
      
//       <CategorySidebar
//         categories={data.sidebarCategories}
//         activeCategory={activeCategory} // Pass down active state
//         onSelectCategory={(id) => setActiveCategory(id as CategoryID)} // Pass down setter
//       />

//       {/* --- Main Content Area --- */}
//       <div className="flex flex-1 flex-col overflow-hidden">
        
//         {/* Main Header (Search, Select All) */}
//         <div className="border-b border-gray-200 p-4">
//           <div className="flex items-center justify-between">
//             {/* Title changes based on active category */}
//             <h2 className="text-xl font-semibold capitalize text-gray-900">
//               {activeCategory} List
//             </h2>
//             <div className="flex items-center gap-4">
//               <button
//                 onClick={handleSelectAll}
//                 className="text-sm font-medium text-blue-600 hover:text-blue-800"
//               >
//                 Select All
//               </button>
//               <button
//                 onClick={handleUnselectAll}
//                 className="text-sm font-medium text-blue-600 hover:text-blue-800"
//               >
//                 Unselect All
//               </button>
//             </div>
//           </div>
          
//           <div className="relative mt-4">
//             {/* (Search bar - logic would need to be updated to search the active list) */}
//             <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
//               <MagnifyingGlassIcon className="h-5 w-5 text-gray-400" />
//             </div>
//             <input
//               type="text"
//               placeholder={`Search by ${activeCategory} name...`}
//               value={searchTerm}
//               onChange={(e) => setSearchTerm(e.target.value)}
//               className="w-full rounded-md border-gray-300 pl-10 shadow-sm focus:border-blue-500 focus:ring-blue-500"
//             />
//           </div>
//         </div>

//         {/* --- DYNAMIC CONTENT --- */}
//         <div className="flex-1 overflow-y-auto p-6">
//           {renderActiveList()}
//         </div>

        
//         <SelectionFooter selectedCount={totalSelectedCount} />
//       </div>
//     </div>
//   );
// }

// src/pages/AddMetricsPage.tsx
import { useState, useEffect, useMemo } from 'react'; // useMemo import karein
import { MagnifyingGlassIcon } from '@heroicons/react/24/outline';
import rawData from '../data/dummyData.json';
import type { AppData } from '../data/types'; 
import CategorySidebar from '../components/CategorySidebar';
import MetricList from '../components/MetricList';
import PolicyList from '../components/PolicyList';
import IncidentList from '../components/IncidentList'; 
import RiskList from '../components/RiskList'; 
import SelectionFooter from '../components/SelectionFooter';

const data: AppData = rawData;

type CategoryID = 'metrics' | 'policies' | 'incidents' | 'risks';

export default function AddMetricsPage() {

  const [activeCategory, setActiveCategory] = useState<CategoryID>('metrics');
  
  const [selections, setSelections] = useState<Record<CategoryID, Set<string>>>({
    metrics: new Set(),
    policies: new Set(),
    incidents: new Set(),
    risks: new Set(),
  });
  
  const [searchTerm, setSearchTerm] = useState('');

  // --- AAPKA DEBOUNCE LOGIC (YEH SAHI HAI) ---
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState(searchTerm);
  useEffect(() => {
    const handler = setTimeout(() => setDebouncedSearchTerm(searchTerm), 300);
    return () => clearTimeout(handler);
  }, [searchTerm]);


  // --- EVENT HANDLERS (YEH SAB SAHI HAIN) ---
  const handleToggleItem = (category: CategoryID, id: string) => {
    setSelections(prev => {
      const newCategorySet = new Set(prev[category]);
      if (newCategorySet.has(id)) {
        newCategorySet.delete(id);
      } else {
        newCategorySet.add(id);
      }
      return {
        ...prev,
        [category]: newCategorySet,
      };
    });
  };

  const handleSelectAll = () => {

    let allIds: string[] = [];
    if (activeCategory === 'metrics') {
      // NOTE: Yahan 'filteredMetrics' se ID lena behtar hoga
      // Lekin simplicity ke liye abhi 'data.metricGroups' hi rakhte hain
      allIds = data.metricGroups.flatMap(g => g.metrics.map(m => m.id));
    } else if (activeCategory === 'policies') {
      allIds = data.policyGroups.flatMap(g => g.policies.map(p => p.id));
    } else if (activeCategory === 'incidents') {
      allIds = data.incidentGroups.flatMap(g => g.incidents.map(i => i.id));
    } else if (activeCategory === 'risks') { 
      allIds = data.riskGroups.flatMap(g => g.risks.map(r => r.id));
    }
    setSelections(prev => ({
      ...prev,
      [activeCategory]: new Set(allIds),
    }));
  };

  const handleUnselectAll = () => {
    // ... (Aapka handleUnselectAll code bilkul sahi hai)
    setSelections(prev => ({
      ...prev,
      [activeCategory]: new Set(),
    }));
  };
  
  const totalSelectedCount = Object.values(selections).reduce((acc, currentSet) => acc + currentSet.size, 0);

  // --- ⬇️ OPTIMIZED FILTERING LOGIC ⬇️ ---
  // Hum har list ke liye alag se memoized filtered data banayenge.
  // Yeh 'debouncedSearchTerm' par depend karega.

  const filteredMetrics = useMemo(() => {
    const term = debouncedSearchTerm.toLowerCase();
    if (!term) return data.metricGroups; // Search khaali hai toh poora data
    return data.metricGroups
      .map(group => ({
        ...group,
        metrics: group.metrics.filter(m => m.text.toLowerCase().includes(term))
      }))
      .filter(group => group.metrics.length > 0); // Khaali groups hata do
  }, [debouncedSearchTerm]); // Sirf 'debouncedSearchTerm' badalne par run hoga

  const filteredPolicies = useMemo(() => {
    const term = debouncedSearchTerm.toLowerCase();
    if (!term) return data.policyGroups;
    return data.policyGroups
      .map(group => ({
        ...group,
        policies: group.policies.filter(p => p.text.toLowerCase().includes(term))
      }))
      .filter(group => group.policies.length > 0);
  }, [debouncedSearchTerm]);

  const filteredIncidents = useMemo(() => {
    const term = debouncedSearchTerm.toLowerCase();
    if (!term) return data.incidentGroups;
    return data.incidentGroups
      .map(group => ({
        ...group,
        incidents: group.incidents.filter(i => i.text.toLowerCase().includes(term))
      }))
      .filter(group => group.incidents.length > 0);
  }, [debouncedSearchTerm]);

  const filteredRisks = useMemo(() => {
    const term = debouncedSearchTerm.toLowerCase();
    if (!term) return data.riskGroups;
    return data.riskGroups
      .map(group => ({
        ...group,
        risks: group.risks.filter(r => r.text.toLowerCase().includes(term))
      }))
      .filter(group => group.risks.length > 0);
  }, [debouncedSearchTerm]);


  // --- ⬇️ RENDER FUNCTION (AB FILTERED DATA USE KAREGA) ⬇️ ---
  const renderActiveList = () => {
    switch (activeCategory) {
      case 'metrics':
        return (
          <MetricList
            groups={filteredMetrics} // <-- UPDATED
            selectedMetrics={selections.metrics}
            onToggleMetric={(id) => handleToggleItem('metrics', id)}
          />
        );
      case 'policies':
        return (
          <PolicyList
            groups={filteredPolicies} // <-- UPDATED
            selectedPolicies={selections.policies}
            onTogglePolicy={(id) => handleToggleItem('policies', id)}
          />
        );
      case 'incidents': 
        return (
          <IncidentList
            groups={filteredIncidents} // <-- UPDATED
            selectedIncidents={selections.incidents}
            onToggleIncident={(id) => handleToggleItem('incidents', id)}
          />
        );
      case 'risks': 
        return (
          <RiskList
            groups={filteredRisks} // <-- UPDATED
            selectedRisks={selections.risks}
            onToggleRisk={(id) => handleToggleItem('risks', id)}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="flex h-screen bg-white">
      
      <CategorySidebar
        categories={data.sidebarCategories}
        activeCategory={activeCategory}
        onSelectCategory={(id) => {
          setActiveCategory(id as CategoryID);
          // Optional: Category badalne par search clear kar sakte hain
          // setSearchTerm(''); 
        }}
      />

      {/* --- Main Content Area --- */}
      <div className="flex flex-1 flex-col overflow-hidden">
        
        {/* Main Header (Search, Select All) */}
        <div className="border-b border-gray-200 p-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold capitalize text-gray-900">
              {activeCategory} List
            </h2>
            <div className="flex items-center gap-4">
              <button
                onClick={handleSelectAll}
                className="text-sm font-medium text-blue-600 hover:text-blue-800"
              >
                Select All
              </button>
              <button
                onClick={handleUnselectAll}
                className="text-sm font-medium text-blue-600 hover:text-blue-800"
              >
                Unselect All
              </button>
            </div>
          </div>
          
          <div className="relative mt-4">
            {/* Search bar ab sahi se kaam karega */}
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
              <MagnifyingGlassIcon className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              placeholder={`Search by ${activeCategory} name...`}
              value={searchTerm} // Controlled by 'searchTerm'
              onChange={(e) => setSearchTerm(e.target.value)} // 'searchTerm' ko update karega
              className="w-full rounded-md border-gray-300 pl-10 shadow-sm focus:border-blue-500 focus:ring-blue-500"
            />
          </div>
        </div>

        {/* --- DYNAMIC CONTENT --- */}
        <div className="flex-1 overflow-y-auto p-6">
          {renderActiveList()}
        </div>
        
        <SelectionFooter selectedCount={totalSelectedCount} />
      </div>
    </div>
  );
}