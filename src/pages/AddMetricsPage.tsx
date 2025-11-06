// // src/pages/AddMetricsPage.tsx
// import { useState, useEffect, useMemo } from 'react';
// import { MagnifyingGlassIcon, FunnelIcon } from '@heroicons/react/24/outline';
// import rawData from '../data/dummyData.json';
// import type { AppData } from '../data/types'; 
// import CategorySidebar from '../components/CategorySidebar';
// import MetricList from '../components/MetricList';
// import PolicyList from '../components/PolicyList';
// import IncidentList from '../components/IncidentList'; 
// import RiskList from '../components/RiskList'; 
// import SelectionFooter from '../components/SelectionFooter';
// import HeaderCards from '../components/HeaderCards';

// const data: AppData = rawData;
// // Naye types define aur export karein
// export type CategoryID = 'metrics' | 'policies' | 'incidents' | 'risks';
// export type ViewMode = CategoryID | 'recommended' | 'browseAll';

// export default function AddMetricsPage() {
  
//   // --- STATE ---
//   const [activeView, setActiveView] = useState<ViewMode>('metrics'); // Default 'metrics' (jaisa image mein hai)
//   const [selections, setSelections] = useState<Record<CategoryID, Set<string>>>({
//     metrics: new Set(), policies: new Set(), incidents: new Set(), risks: new Set(),
//   });
//   const [searchTerm, setSearchTerm] = useState('');
//   const [debouncedSearchTerm, setDebouncedSearchTerm] = useState(searchTerm);

//   // --- Debounce Logic (No change) ---
//   useEffect(() => {
//     const handler = setTimeout(() => setDebouncedSearchTerm(searchTerm), 300);
//     return () => clearTimeout(handler);
//   }, [searchTerm]);

//   // --- Filtering Logic (No change) ---
//   // Yeh 'useMemo' blocks 'filteredMetrics', 'filteredPolicies' etc. waise hi rahenge
//   const filteredMetrics = useMemo(() => {
//     const term = debouncedSearchTerm.toLowerCase();
//     if (!term) return data.metricGroups; 
//     return data.metricGroups.map(group => ({ ...group, metrics: group.metrics.filter(m => m.text.toLowerCase().includes(term)) })).filter(group => group.metrics.length > 0); 
//   }, [debouncedSearchTerm]);

//   const filteredPolicies = useMemo(() => {
//     const term = debouncedSearchTerm.toLowerCase();
//     if (!term) return data.policyGroups;
//     return data.policyGroups.map(group => ({ ...group, policies: group.policies.filter(p => p.text.toLowerCase().includes(term)) })).filter(group => group.policies.length > 0);
//   }, [debouncedSearchTerm]);

//   const filteredIncidents = useMemo(() => {
//     const term = debouncedSearchTerm.toLowerCase();
//     if (!term) return data.incidentGroups;
//     return data.incidentGroups.map(group => ({ ...group, incidents: group.incidents.filter(i => i.text.toLowerCase().includes(term)) })).filter(group => group.incidents.length > 0);
//   }, [debouncedSearchTerm]);

//   const filteredRisks = useMemo(() => {
//     const term = debouncedSearchTerm.toLowerCase();
//     if (!term) return data.riskGroups;
//     return data.riskGroups.map(group => ({ ...group, risks: group.risks.filter(r => r.text.toLowerCase().includes(term)) })).filter(group => group.risks.length > 0);
//   }, [debouncedSearchTerm]);


//   // --- NAYA FILTERED LOGIC: Recommended ---
//   const { recommendedMetrics, recommendedPolicies } = useMemo(() => {
//     const term = debouncedSearchTerm.toLowerCase();
//     const recMetricIds = new Set(data.recommended.metrics);
//     const recPolicyIds = new Set(data.recommended.policies);

//     // Recommended Metrics ko filter karo
//     const recMetrics = data.metricGroups
//       .map(group => ({
//         ...group,
//         metrics: group.metrics.filter(m => 
//           recMetricIds.has(m.id) && m.text.toLowerCase().includes(term)
//         )
//       }))
//       .filter(group => group.metrics.length > 0);
      
//     // Recommended Policies ko filter karo
//     const recPolicies = data.policyGroups
//       .map(group => ({
//         ...group,
//         policies: group.policies.filter(p => 
//           recPolicyIds.has(p.id) && p.text.toLowerCase().includes(term)
//         )
//       }))
//       .filter(group => group.policies.length > 0);

//     return { recommendedMetrics: recMetrics, recommendedPolicies: recPolicies };
//   }, [debouncedSearchTerm]); // Yeh data.recommended par bhi depend karta hai


//   // --- Event Handlers (Updated for 'activeView') ---
//   const handleToggleItem = (category: CategoryID, id: string) => {
//     setSelections(prev => {
//       const newCategorySet = new Set(prev[category]);
//       if (newCategorySet.has(id)) { newCategorySet.delete(id); } else { newCategorySet.add(id); }
//       return { ...prev, [category]: newCategorySet, };
//     });
//   };

//   const handleSelectAll = () => {
//      if (activeView === 'browseAll') {
//         // Sab kuch select karo (filtered)
//         setSelections({
//             metrics: new Set(filteredMetrics.flatMap(g => g.metrics.map(m => m.id))),
//             policies: new Set(filteredPolicies.flatMap(g => g.policies.map(p => p.id))),
//             incidents: new Set(filteredIncidents.flatMap(g => g.incidents.map(i => i.id))),
//             risks: new Set(filteredRisks.flatMap(g => g.risks.map(r => r.id))),
//         });
//      } else if (activeView === 'recommended') {
//         // Sirf recommended items ko select karo (filtered)
//         setSelections(prev => ({
//             ...prev,
//             metrics: new Set(recommendedMetrics.flatMap(g => g.metrics.map(m => m.id))),
//             policies: new Set(recommendedPolicies.flatMap(g => g.policies.map(p => p.id))),
//         }));
//      } else {
//         // Single category select logic
//         let allIds: string[] = [];
//         if (activeView === 'metrics') allIds = filteredMetrics.flatMap(g => g.metrics.map(m => m.id));
//         else if (activeView === 'policies') allIds = filteredPolicies.flatMap(g => g.policies.map(p => p.id));
//         else if (activeView === 'incidents') allIds = filteredIncidents.flatMap(g => g.incidents.map(i => i.id));
//         else if (activeView === 'risks') allIds = filteredRisks.flatMap(g => g.risks.map(r => r.id));
        
//         setSelections(prev => ({ ...prev, [activeView]: new Set(allIds) }));
//      }
//   };

//   const handleUnselectAll = () => {
//     if (activeView === 'browseAll') {
//         setSelections({ metrics: new Set(), policies: new Set(), incidents: new Set(), risks: new Set() });
//     } else if (activeView === 'recommended') {
//         setSelections(prev => ({ ...prev, metrics: new Set(), policies: new Set() }));
//     } else {
//         setSelections(prev => ({ ...prev, [activeView]: new Set() }));
//     }
//   };
  
//   const totalSelectedCount = Object.values(selections).reduce((acc, currentSet) => acc + currentSet.size, 0);

//   // --- Render Logic (Updated for 'browseAll' & 'recommended') ---
//   const renderActiveList = () => {
//     // "Browse All" view
//     if (activeView === 'browseAll') {
//       return (
//         <div className="space-y-8">
//           {filteredMetrics.length > 0 && (
//             <div>
//               <h3 className="mb-4 text-base font-semibold text-gray-900">Metrics</h3>
//               <MetricList groups={filteredMetrics} selectedMetrics={selections.metrics} onToggleMetric={(id) => handleToggleItem('metrics', id)} />
//             </div>
//           )}
//           {filteredPolicies.length > 0 && (
//             <div>
//               <h3 className="mb-4 text-base font-semibold text-gray-900">Polices</h3>
//               <PolicyList groups={filteredPolicies} selectedPolicies={selections.policies} onTogglePolicy={(id) => handleToggleItem('policies', id)} />
//             </div>
//           )}
//           {filteredIncidents.length > 0 && (
//              <div>
//               <h3 className="mb-4 text-base font-semibold text-gray-900">Incidents</h3>
//               <IncidentList groups={filteredIncidents} selectedIncidents={selections.incidents} onToggleIncident={(id) => handleToggleItem('incidents', id)} />
//             </div>
//           )}
//           {filteredRisks.length > 0 && (
//             <div>
//               <h3 className="mb-4 text-base font-semibold text-gray-900">Risks</h3>
//               <RiskList groups={filteredRisks} selectedRisks={selections.risks} onToggleRisk={(id) => handleToggleItem('risks', id)} />
//             </div>
//           )}
//         </div>
//       );
//     }
    
//     // "Recommended" view
//     if (activeView === 'recommended') {
//         return (
//           <div className="space-y-8">
//             {recommendedMetrics.length > 0 && (
//               <div>
//                 <h3 className="mb-4 text-base font-semibold text-gray-900">Recommended Metrics</h3>
//                 <MetricList groups={recommendedMetrics} selectedMetrics={selections.metrics} onToggleMetric={(id) => handleToggleItem('metrics', id)} />
//               </div>
//             )}
//             {recommendedPolicies.length > 0 && (
//               <div>
//                 <h3 className="mb-4 text-base font-semibold text-gray-900">Recommended Polices</h3>
//                 <PolicyList groups={recommendedPolicies} selectedPolicies={selections.policies} onTogglePolicy={(id) => handleToggleItem('policies', id)} />
//               </div>
//             )}
//           </div>
//         );
//     }

//     // Single Category view
//     switch (activeView) {
//       case 'metrics': return (<MetricList groups={filteredMetrics} selectedMetrics={selections.metrics} onToggleMetric={(id) => handleToggleItem('metrics', id)} />);
//       case 'policies': return (<PolicyList groups={filteredPolicies} selectedPolicies={selections.policies} onTogglePolicy={(id) => handleToggleItem('policies', id)} />);
//       case 'incidents': return (<IncidentList groups={filteredIncidents} selectedIncidents={selections.incidents} onToggleIncident={(id) => handleToggleItem('incidents',id)} />);
//       case 'risks': return (<RiskList groups={filteredRisks} selectedRisks={selections.risks} onToggleRisk={(id) => handleToggleItem('risks', id)} />);
//       default: return null;
//     }
//   };
  
//   const getListTitle = () => {
//     if (activeView === 'browseAll') return 'All Items List';
//     if (activeView === 'recommended') return 'Recommended List';
//     return `${activeView} List`;
//   };

//   // --- ⬇️ JSX / LAYOUT (UI Match ke liye) ⬇️ ---
//   return (
//     <div className="flex h-screen flex-col bg-white">
      
//       {/* 1. Header (Title, Cards, Search) */}
//       <header className="flex-shrink-0 border-b border-gray-200 bg-white p-6">
//         <div className="flex items-start justify-between">
//           <div>
//             <h1 className="text-2xl font-semibold text-gray-900">Add Metrics</h1>
//             <p className="mt-1 text-sm text-gray-600">
//               Select one or more content types, then choose specific items to include
//             </p>
//           </div>
//           <div className="w-full max-w-xs">
//             <div className="relative">
//               <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
//                 <MagnifyingGlassIcon className="h-5 w-5 text-gray-400" />
//               </div>
//               <input
//                 type="text"
//                 placeholder="Search by metric name or standard..."
//                 value={searchTerm}
//                 onChange={(e) => setSearchTerm(e.target.value)}
//                 className="w-full rounded-md border-gray-300 pl-10 shadow-sm focus:border-blue-500 focus:ring-blue-500"
//               />
//             </div>
//           </div>
//         </div>
//         <div className="mt-6">
//           <HeaderCards 
//             activeView={activeView}
//             onSelectView={setActiveView}
//           />
//         </div>
//       </header>

//       {/* 2. Main Content Area */}
//       <div className="flex flex-1 overflow-hidden">
        
//         {/* 2a. Sidebar */}
//         <CategorySidebar
//           categories={data.sidebarCategories}
//           activeView={activeView}
//           onSelectCategory={(id) => setActiveView(id as CategoryID)}
//         />

//         {/* 2b. Main Scrollable Area */}
//         <div className="flex flex-1 flex-col overflow-hidden bg-white">
          
//           {/* List Header (Light blue bg, dynamic title) */}
//           <div className="flex-shrink-0 border-b border-gray-200 p-4" style={{ backgroundColor: '#e6f7ff' }}>
//             <div className="flex items-center justify-between">
//               <h2 className="text-lg font-semibold capitalize text-gray-900">
//                 {getListTitle()}
//               </h2>
//               <div className="flex items-center gap-4">
//                 <button onClick={handleSelectAll} className="text-sm font-medium text-blue-600 hover:text-blue-800">
//                   Select All
//                 </button>
//                 <span className="text-gray-400">|</span>
//                 <button onClick={handleUnselectAll} className="text-sm font-medium text-blue-600 hover:text-blue-800">
//                   Unselect All
//                 </button>
//                 <button className="ml-4 flex items-center gap-1.5 rounded-md border border-gray-300 bg-white px-3 py-1.5 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50">
//                   <FunnelIcon className="h-4 w-4 text-gray-500" />
//                   Filter
//                 </button>
//               </div>
//             </div>
//           </div>
          
//           {/* Dynamic List Content */}
//           <div className="flex-1 overflow-y-auto p-6">
//             {renderActiveList()}
//           </div>

//           {/* Footer */}
//           <SelectionFooter selectedCount={totalSelectedCount} />
//         </div>
//       </div>
//     </div>
//   );
// }


// src/pages/AddMetricsPage.tsx
import { useState, useEffect, useMemo } from 'react';
// --- IMPORT UPDATE ---
import { MagnifyingGlassIcon, FunnelIcon, XCircleIcon } from '@heroicons/react/24/outline';
import rawData from '../data/dummyData.json';
import type { AppData } from '../data/types'; 
import CategorySidebar from '../components/CategorySidebar';
import MetricList from '../components/MetricList';
import PolicyList from '../components/PolicyList';
import IncidentList from '../components/IncidentList'; 
import RiskList from '../components/RiskList'; 
import SelectionFooter from '../components/SelectionFooter';
import HeaderCards from '../components/HeaderCards';

const data: AppData = rawData;
export type CategoryID = 'metrics' | 'policies' | 'incidents' | 'risks';
export type ViewMode = CategoryID | 'recommended' | 'browseAll';

export default function AddMetricsPage() {
  
  // --- STATE (No change) ---
  const [activeView, setActiveView] = useState<ViewMode>('metrics');
  const [selections, setSelections] = useState<Record<CategoryID, Set<string>>>({
    metrics: new Set(), policies: new Set(), incidents: new Set(), risks: new Set(),
  });
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState(searchTerm);

  // --- Debounce Logic (No change) ---
  useEffect(() => {
    const handler = setTimeout(() => setDebouncedSearchTerm(searchTerm), 300);
    return () => clearTimeout(handler);
  }, [searchTerm]);

  // --- Filtering Logic (useMemo - No change) ---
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
  const { recommendedMetrics, recommendedPolicies } = useMemo(() => { /* ... (same code) ... */ 
    const term = debouncedSearchTerm.toLowerCase();
    const recMetricIds = new Set(data.recommended.metrics);
    const recPolicyIds = new Set(data.recommended.policies);
    const recMetrics = data.metricGroups.map(group => ({ ...group, metrics: group.metrics.filter(m => recMetricIds.has(m.id) && m.text.toLowerCase().includes(term)) })).filter(group => group.metrics.length > 0);
    const recPolicies = data.policyGroups.map(group => ({ ...group, policies: group.policies.filter(p => recPolicyIds.has(p.id) && p.text.toLowerCase().includes(term)) })).filter(group => group.policies.length > 0);
    return { recommendedMetrics: recMetrics, recommendedPolicies: recPolicies };
  }, [debouncedSearchTerm]);

  // --- Event Handlers (No change) ---
  const handleToggleItem = (category: CategoryID, id: string) => { /* ... (same code) ... */ 
    setSelections(prev => {
      const newCategorySet = new Set(prev[category]);
      if (newCategorySet.has(id)) { newCategorySet.delete(id); } else { newCategorySet.add(id); }
      return { ...prev, [category]: newCategorySet, };
    });
  };
  const handleSelectAll = () => { /* ... (same code) ... */ 
     if (activeView === 'browseAll') {
        setSelections({
            metrics: new Set(filteredMetrics.flatMap(g => g.metrics.map(m => m.id))),
            policies: new Set(filteredPolicies.flatMap(g => g.policies.map(p => p.id))),
            incidents: new Set(filteredIncidents.flatMap(g => g.incidents.map(i => i.id))),
            risks: new Set(filteredRisks.flatMap(g => g.risks.map(r => r.id))),
        });
     } else if (activeView === 'recommended') {
        setSelections(prev => ({
            ...prev,
            metrics: new Set(recommendedMetrics.flatMap(g => g.metrics.map(m => m.id))),
            policies: new Set(recommendedPolicies.flatMap(g => g.policies.map(p => p.id))),
        }));
     } else {
        let allIds: string[] = [];
        if (activeView === 'metrics') allIds = filteredMetrics.flatMap(g => g.metrics.map(m => m.id));
        else if (activeView === 'policies') allIds = filteredPolicies.flatMap(g => g.policies.map(p => p.id));
        else if (activeView === 'incidents') allIds = filteredIncidents.flatMap(g => g.incidents.map(i => i.id));
        else if (activeView === 'risks') allIds = filteredRisks.flatMap(g => g.risks.map(r => r.id));
        setSelections(prev => ({ ...prev, [activeView]: new Set(allIds) }));
     }
  };
  const handleUnselectAll = () => { /* ... (same code) ... */ 
    if (activeView === 'browseAll') {
        setSelections({ metrics: new Set(), policies: new Set(), incidents: new Set(), risks: new Set() });
    } else if (activeView === 'recommended') {
        setSelections(prev => ({ ...prev, metrics: new Set(), policies: new Set() }));
    } else {
        setSelections(prev => ({ ...prev, [activeView]: new Set() }));
    }
  };
  const totalSelectedCount = Object.values(selections).reduce((acc, currentSet) => acc + currentSet.size, 0);

  // --- Render Logic (No change) ---
  const renderActiveList = () => { /* ... (same code) ... */ 
    if (activeView === 'browseAll') {
      return (
        <div className="space-y-8">
          {filteredMetrics.length > 0 && ( <div><h3 className="mb-4 text-base font-semibold text-gray-900">Metrics</h3><MetricList groups={filteredMetrics} selectedMetrics={selections.metrics} onToggleMetric={(id) => handleToggleItem('metrics', id)} /></div> )}
          {filteredPolicies.length > 0 && ( <div><h3 className="mb-4 text-base font-semibold text-gray-900">Polices</h3><PolicyList groups={filteredPolicies} selectedPolicies={selections.policies} onTogglePolicy={(id) => handleToggleItem('policies', id)} /></div> )}
          {filteredIncidents.length > 0 && ( <div><h3 className="mb-4 text-base font-semibold text-gray-900">Incidents</h3><IncidentList groups={filteredIncidents} selectedIncidents={selections.incidents} onToggleIncident={(id) => handleToggleItem('incidents', id)} /></div> )}
          {filteredRisks.length > 0 && ( <div><h3 className="mb-4 text-base font-semibold text-gray-900">Risks</h3><RiskList groups={filteredRisks} selectedRisks={selections.risks} onToggleRisk={(id) => handleToggleItem('risks', id)} /></div> )}
        </div>
      );
    }
    if (activeView === 'recommended') {
        return (
          <div className="space-y-8">
            {recommendedMetrics.length > 0 && ( <div><h3 className="mb-4 text-base font-semibold text-gray-900">Recommended Metrics</h3><MetricList groups={recommendedMetrics} selectedMetrics={selections.metrics} onToggleMetric={(id) => handleToggleItem('metrics', id)} /></div> )}
            {recommendedPolicies.length > 0 && ( <div><h3 className="mb-4 text-base font-semibold text-gray-900">Recommended Polices</h3><PolicyList groups={recommendedPolicies} selectedPolicies={selections.policies} onTogglePolicy={(id) => handleToggleItem('policies', id)} /></div> )}
          </div>
        );
    }
    switch (activeView) {
      case 'metrics': return (<MetricList groups={filteredMetrics} selectedMetrics={selections.metrics} onToggleMetric={(id) => handleToggleItem('metrics', id)} />);
      case 'policies': return (<PolicyList groups={filteredPolicies} selectedPolicies={selections.policies} onTogglePolicy={(id) => handleToggleItem('policies', id)} />);
      case 'incidents': return (<IncidentList groups={filteredIncidents} selectedIncidents={selections.incidents} onToggleIncident={(id) => handleToggleItem('incidents',id)} />);
      case 'risks': return (<RiskList groups={filteredRisks} selectedRisks={selections.risks} onToggleRisk={(id) => handleToggleItem('risks', id)} />);
      default: return null;
    }
  };
  const getListTitle = () => { /* ... (same code) ... */ 
    if (activeView === 'browseAll') return 'All Items List';
    if (activeView === 'recommended') return 'Recommended List';
    return `${activeView} List`;
  };

  // --- ⬇️ JSX / LAYOUT (Search Bar Updated) ⬇️ ---
  return (
    <div className="flex h-screen flex-col bg-white">
      
      {/* 1. Header */}
      <header className="flex-shrink-0 border-b border-gray-200 bg-white p-6">
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900">Add Metrics</h1>
            <p className="mt-1 text-sm text-gray-600">
              Select one or more content types, then choose specific items to include
            </p>
          </div>
          
          {/* --- ⬇️ UPDATED SEARCH BAR ⬇️ --- */}
          <div className="w-full max-w-xs">
            <div className="relative">
              {/* Magnifying Glass Icon */}
              <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                <MagnifyingGlassIcon className="h-5 w-5 text-gray-400" />
              </div>
              
              {/* Input field */}
              <input
                type="text"
                placeholder="Search by metric name or standard..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                // Updated classes to match the image
                className="w-full rounded-md border border-gray-400 py-2 pl-10 pr-10 text-gray-900 placeholder:text-gray-500 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 sm:text-sm"
              />

              {/* Clear Button (Cross button) */}
              {/* Yeh tabhi dikhega jab searchTerm mein text hoga */}
              {searchTerm && (
                <div className="absolute inset-y-0 right-0 flex items-center pr-3">
                  <button
                    type="button"
                    onClick={() => setSearchTerm('')}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    <XCircleIcon className="h-5 w-5" />
                  </button>
                </div>
              )}
            </div>
          </div>
          {/* --- ⬆️ END OF UPDATED SEARCH BAR ⬆️ --- */}

        </div>
        <div className="mt-6">
          <HeaderCards 
            activeView={activeView}
            onSelectView={setActiveView}
          />
        </div>
      </header>

      {/* 2. Main Content Area (No change) */}
      <div className="flex flex-1 overflow-hidden">
        
        {/* 2a. Sidebar */}
        <CategorySidebar
          categories={data.sidebarCategories}
          activeView={activeView}
          onSelectCategory={(id) => setActiveView(id as CategoryID)}
        />

        {/* 2b. Main Scrollable Area */}
        <div className="flex flex-1 flex-col overflow-hidden bg-white">
          
          {/* List Header */}
          <div className="flex-shrink-0 border-b border-gray-200 p-4" style={{ backgroundColor: '#e6f7ff' }}>
            {/* ... (same code) ... */}
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold capitalize text-gray-900">
                {getListTitle()}
              </h2>
              <div className="flex items-center gap-4">
                <button onClick={handleSelectAll} className="text-sm font-medium text-blue-600 hover:text-blue-800">
                  Select All
                </button>
                <span className="text-gray-400">|</span>
                <button onClick={handleUnselectAll} className="text-sm font-medium text-blue-600 hover:text-blue-800">
                  Unselect All
                </button>
                <button className="ml-4 flex items-center gap-1.5 rounded-md border border-gray-300 bg-white px-3 py-1.5 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50">
                  <FunnelIcon className="h-4 w-4 text-gray-500" />
                  Filter
                </button>
              </div>
            </div>
          </div>
          
          {/* Dynamic List Content */}
          <div className="flex-1 overflow-y-auto p-6">
            {renderActiveList()}
          </div>

          {/* Footer */}
          <SelectionFooter selectedCount={totalSelectedCount} />
        </div>
      </div>
    </div>
  );
}