// src/data/types.ts

export interface WelcomeStat {
  id: string;
  label: string;
}

export interface SidebarCategory {
  id: string;
  name: string;
  count: number;
}

// --- Metric Types ---
export interface Metric {
  id: string;
  text: string;
}
export interface MetricGroup {
  groupName: string;
  metrics: Metric[];
}

// --- Policy Types ---
export interface Policy {
  id: string;
  text: string;
}
export interface PolicyGroup {
  groupName: string;
  policies: Policy[];
}

// --- Incident Types (Corrected) ---
export interface Incident {
  id: string;
  text: string;
}
export interface IncidentGroup {
  groupName: string;
  incidents: Incident[];
}

// --- Risk Types ---
export interface Risk {
  id: string;
  text: string;
}
export interface RiskGroup {
  groupName: string;
  risks: Risk[];
}


// --- Recommended Types (NEW) ---
export interface RecommendedData {
  metrics: string[]; // Sirf IDs ki list
  policies: string[]; // Sirf IDs ki list
}

// --- Main AppData Type (Updated) ---
export interface AppData {
  welcomeStats: WelcomeStat[];
  sidebarCategories: SidebarCategory[];
  metricGroups: MetricGroup[];
  policyGroups: PolicyGroup[];
  incidentGroups: IncidentGroup[];
  riskGroups: RiskGroup[];
  recommended: RecommendedData; // <-- YEH NAYA ADD HUA HAI
}