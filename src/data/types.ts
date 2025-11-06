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

// --- Main AppData Type ---
export interface AppData {
  welcomeStats: WelcomeStat[];
  sidebarCategories: SidebarCategory[];
  metricGroups: MetricGroup[];
  policyGroups: PolicyGroup[];
  incidentGroups: IncidentGroup[];
  riskGroups: RiskGroup[];
}