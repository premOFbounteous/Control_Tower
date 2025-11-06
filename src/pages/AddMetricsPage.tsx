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
// src/pages/AddMetricsPage.tsx
// src/pages/AddMetricsPage.tsx
import { useState, useEffect, useMemo } from 'react';
import { MagnifyingGlassIcon, FunnelIcon } from '@heroicons/react/24/outline';
import rawData from '../data/dummyData.json';
import type { AppData } from '../data/types'; 
import CategorySidebar from '../components/CategorySidebar';
import MetricList from '../components/MetricList';
import PolicyList from '../components/PolicyList';
import IncidentList from '../components/IncidentList'; 
import RiskList from '../components/RiskList'; 
import SelectionFooter from '../components/SelectionFooter';
import TopCards from '../components/TopCards';
import type { ViewMode } from '../components/TopCards'; // Naya type import karein

const data: AppData = rawData;
// Yeh type export karein taaki TopCards isko use kar sake
export type CategoryID = 'metrics' | 'policies' | 'incidents' | 'risks';

export default function AddMetricsPage() {
  
  // --- STATE UPDATE ---
  // 'activeCategory' ko 'activeView' se badal diya
  const [activeView, setActiveView] = useState<ViewMode>('recommended');
  
  const [selections, setSelections] = useState<Record<CategoryID, Set<string>>>({
    metrics: new Set(), policies: new Set(), incidents: new Set(), risks: new Set(),
  });
  
  // ... (searchTerm aur debouncedSearchTerm wahi rahenge)
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState(searchTerm);
  useEffect(() => {
    const handler = setTimeout(() => setDebouncedSearchTerm(searchTerm), 300);
    return () => clearTimeout(handler);
  }, [searchTerm]);

  // --- EVENT HANDLERS (UPDATED) ---
  
  // 'handleToggleItem' wahi rahega
  const handleToggleItem = (category: CategoryID, id: string) => { /* ... (same code) ... */ 
    setSelections(prev => {
      const newCategorySet = new Set(prev[category]);
      if (newCategorySet.has(id)) { newCategorySet.delete(id); } else { newCategorySet.add(id); }
      return { ...prev, [category]: newCategorySet, };
    });
  };

  // 'handleSelectAll' ko update karna hoga 'browseAll' ke liye
  const handleSelectAll = () => {
    let allIds: Record<CategoryID, Set<string>> = {
      metrics: new Set(), policies: new Set(), incidents: new Set(), risks: new Set(),
    };

    if (activeView === 'browseAll') {
      // Sab kuch select karo (filtered)
      allIds.metrics = new Set(filteredMetrics.flatMap(g => g.metrics.map(m => m.id)));
      allIds.policies = new Set(filteredPolicies.flatMap(g => g.policies.map(p => p.id)));
      allIds.incidents = new Set(filteredIncidents.flatMap(g => g.incidents.map(i => i.id)));
      allIds.risks = new Set(filteredRisks.flatMap(g => g.risks.map(r => r.id)));
      setSelections(allIds);

    } else if (activeView === 'recommended' || activeView === 'metrics') {
      allIds.metrics = new Set(filteredMetrics.flatMap(g => g.metrics.map(m => m.id)));
      setSelections(prev => ({ ...prev, metrics: allIds.metrics }));
    } else if (activeView === 'policies') {
      allIds.policies = new Set(filteredPolicies.flatMap(g => g.policies.map(p => p.id)));
      setSelections(prev => ({ ...prev, policies: allIds.policies }));
    } else if (activeView === 'incidents') {
      allIds.incidents = new Set(filteredIncidents.flatMap(g => g.incidents.map(i => i.id)));
      setSelections(prev => ({ ...prev, incidents: allIds.incidents }));
    } else if (activeView === 'risks') {
      allIds.risks = new Set(filteredRisks.flatMap(g => g.risks.map(r => r.id)));
      setSelections(prev => ({ ...prev, risks: allIds.risks }));
    }
  };

  // 'handleUnselectAll' ko bhi update karna hoga
  const handleUnselectAll = () => {
    if (activeView === 'browseAll') {
      // Sab kuch unselect karo
      setSelections({ metrics: new Set(), policies: new Set(), incidents: new Set(), risks: new Set() });
    } else if (activeView === 'recommended' || activeView === 'metrics') {
      setSelections(prev => ({ ...prev, metrics: new Set() }));
    } else if (activeView === 'policies') {
      setSelections(prev => ({ ...prev, policies: new Set() }));
    } else if (activeView === 'incidents') {
      setSelections(prev => ({ ...prev, incidents: new Set() }));
    } else if (activeView === 'risks') {
      setSelections(prev => ({ ...prev, risks: new Set() }));
    }
  };
  
  const totalSelectedCount = Object.values(selections).reduce((acc, currentSet) => acc + currentSet.size, 0);

  // --- Filtering Logic (useMemo) wahi rahega ---
  const filteredMetrics = useMemo(() => { /* ... (same code) ... */ 
    const term = debouncedSearchTerm.toLowerCase();
    if (!term) return data.metricGroups; 
    return data.metricGroups.map(group => ({ ...group, metrics: group.metrics.filter(m => m.text.toLowerCase().includes(term)) })).filter(group => group.metrics.length > 0); 
  }, [debouncedSearchTerm]);
  const filteredPolicies = useMemo(() => { /* ... (same code) ... */ 
    const term = debouncedSearchTerm.toLowerCase();
    if (!term) return data.policyGroups;
    return data.policyGroups.map(group => ({ ...group, policies: group.policies.filter(p => p.text.toLowerCase().includes(term)) })).filter(group => group.policies.length > 0);
  }, [debouncedSearchTerm]);
  const filteredIncidents = useMemo(() => { /* ... (same code) ... */ 
    const term = debouncedSearchTerm.toLowerCase();
    if (!term) return data.incidentGroups;
    return data.incidentGroups.map(group => ({ ...group, incidents: group.incidents.filter(i => i.text.toLowerCase().includes(term)) })).filter(group => group.incidents.length > 0);
  }, [debouncedSearchTerm]);
  const filteredRisks = useMemo(() => { /* ... (same code) ... */ 
    const term = debouncedSearchTerm.toLowerCase();
    if (!term) return data.riskGroups;
    return data.riskGroups.map(group => ({ ...group, risks: group.risks.filter(r => r.text.toLowerCase().includes(term)) })).filter(group => group.risks.length > 0);
  }, [debouncedSearchTerm]);

  // --- NAYA RENDER LOGIC ---
  const renderListArea = () => {
    // "Browse All" view
    if (activeView === 'browseAll') {
      return (
        <>
          {/* Metrics List */}
          {filteredMetrics.length > 0 && (
            <div className="mb-8">
              <h3 className="mb-4 text-lg font-semibold text-gray-900">Metrics</h3>
              <MetricList groups={filteredMetrics} selectedMetrics={selections.metrics} onToggleMetric={(id) => handleToggleItem('metrics', id)} />
            </div>
          )}
          {/* Policies List */}
          {filteredPolicies.length > 0 && (
            <div className="mb-8">
              <h3 className="mb-4 text-lg font-semibold text-gray-900">Policies</h3>
              <PolicyList groups={filteredPolicies} selectedPolicies={selections.policies} onTogglePolicy={(id) => handleToggleItem('policies', id)} />
            </div>
          )}
          {/* Incidents List */}
          {filteredIncidents.length > 0 && (
            <div className="mb-8">
              <h3 className="mb-4 text-lg font-semibold text-gray-900">Incidents</h3>
              <IncidentList groups={filteredIncidents} selectedIncidents={selections.incidents} onToggleIncident={(id) => handleToggleItem('incidents', id)} />
            </div>
          )}
          {/* Risks List */}
          {filteredRisks.length > 0 && (
            <div className="mb-8">
              <h3 className="mb-4 text-lg font-semibold text-gray-900">Risks</h3>
              <RiskList groups={filteredRisks} selectedRisks={selections.risks} onToggleRisk={(id) => handleToggleItem('risks', id)} />
            </div>
          )}
        </>
      );
    }

    // "Recommended" view (hum 'metrics' dikhayenge)
    if (activeView === 'recommended') {
      return <MetricList groups={filteredMetrics} selectedMetrics={selections.metrics} onToggleMetric={(id) => handleToggleItem('metrics', id)} />;
    }

    // Single Category view
    switch (activeView) {
      case 'metrics': return (<MetricList groups={filteredMetrics} selectedMetrics={selections.metrics} onToggleMetric={(id) => handleToggleItem('metrics', id)} />);
      case 'policies': return (<PolicyList groups={filteredPolicies} selectedPolicies={selections.policies} onTogglePolicy={(id) => handleToggleItem('policies', id)} />);
      case 'incidents': return (<IncidentList groups={filteredIncidents} selectedIncidents={selections.incidents} onToggleIncident={(id) => handleToggleItem('incidents', id)} />);
      case 'risks': return (<RiskList groups={filteredRisks} selectedRisks={selections.risks} onToggleRisk={(id) => handleToggleItem('risks', id)} />);
      default: return null;
    }
  };

  // Helper to get the title for the list header
  const getListTitle = () => {
    if (activeView === 'browseAll') return 'All Items';
    if (activeView === 'recommended') return 'Recommended List';
    return `${activeView} List`; // 'metrics' -> 'Metrics List'
  };

  // --- RETURN (JSX) ---
  return (
    <div className="flex h-screen flex-col bg-gray-50">
      
      {/* 1. Header (wahi rahega) */}
      <header className="flex-shrink-0 border-b border-gray-200 bg-white p-6">
        {/* ... (same header code) ... */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900">Add Metrics</h1>
            <p className="mt-1 text-sm text-gray-600">
              Select one or more content types, then choose specific items to include.
            </p>
          </div>
          <div className="w-full max-w-xs">
            <div className="relative">
              <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                <MagnifyingGlassIcon className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                placeholder="Search all items..." // Updated placeholder
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full rounded-md border-gray-300 pl-10 shadow-sm focus:border-blue-500 focus:ring-blue-500"
              />
            </div>
          </div>
        </div>
      </header>

      {/* 2. Main Content Area */}
      <div className="flex flex-1 overflow-hidden">
        
        {/* 2a. Sidebar (Updated props) */}
        <CategorySidebar
          categories={data.sidebarCategories}
          activeView={activeView}
          onSelectCategory={(id) => setActiveView(id as CategoryID)}
        />

        {/* 2b. Main Scrollable Area */}
        <div className="flex flex-1 flex-col overflow-hidden">
          
          <div className="flex-1 overflow-y-auto p-6">
            
            {/* Top Cards (Updated props) */}
            <TopCards
              activeView={activeView}
              onSelectView={setActiveView}
            />

            {/* List Header (Updated title) */}
            <div className="flex items-center justify-between rounded-t-lg border-x border-t border-gray-200 bg-gray-50 p-4">
              <h2 className="text-lg font-semibold capitalize text-gray-900">
                {getListTitle()}
              </h2>
              <div className="flex items-center gap-4">
                <button onClick={handleSelectAll} className="text-sm font-medium text-blue-600 hover:text-blue-800">
                  Select All
                </button>
                <span className="text-gray-300">|</span>
                <button onClick={handleUnselectAll} className="text-sm font-medium text-blue-600 hover:text-blue-800">
                  Unselect All
                </button>
                <button className="ml-4 flex items-center gap-1.5 rounded-md border border-gray-300 bg-white px-3 py-1.5 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50">
                  <FunnelIcon className="h-4 w-4 text-gray-500" />
                  Filter
                </button>
              </div>
            </div>

            {/* Dynamic List Content */}
            <div className="rounded-b-lg border-x border-b border-gray-200 bg-white p-6">
              {renderListArea()}
            </div>
          </div>

          {/* Footer */}
          <SelectionFooter selectedCount={totalSelectedCount} />
        </div>
      </div>
    </div>
  );
}