// src/components/IncidentList.tsx
// src/components/IncidentList.tsx
import type { IncidentGroup } from '../data/types';
import IncidentItem from './IncidentItem'; 

interface IncidentListProps {
  groups: IncidentGroup[];
  selectedIncidents: Set<string>;
  onToggleIncident: (id: string) => void;
}

export default function IncidentList({
  groups,
  selectedIncidents,
  onToggleIncident,
}: IncidentListProps) {
  return (
    <div className="space-y-6">
      {groups.map((group) => (
        <div key={group.groupName}>
          <h4 className="mb-2 text-sm font-semibold uppercase text-gray-500">
            {group.groupName}
          </h4>
          <div className="space-y-1">
            {group.incidents.map((incident) => (
              <IncidentItem
                key={incident.id}
                incident={incident}
                isSelected={selectedIncidents.has(incident.id)}
                onToggle={onToggleIncident}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}