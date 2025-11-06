import type { RiskGroup } from '../data/types';
import RiskItem from './RiskItem'; // Yeh file abhi banayenge

interface RiskListProps {
  groups: RiskGroup[];
  selectedRisks: Set<string>;
  onToggleRisk: (id: string) => void;
}

export default function RiskList({
  groups,
  selectedRisks,
  onToggleRisk,
}: RiskListProps) {
  return (
    <div className="space-y-6">
      {groups.map((group) => (
        <div key={group.groupName}>
          <h4 className="mb-2 text-sm font-semibold uppercase text-gray-500">
            {group.groupName}
          </h4>
          <div className="space-y-1">
            {group.risks.map((risk) => (
              <RiskItem
                key={risk.id}
                risk={risk}
                isSelected={selectedRisks.has(risk.id)}
                onToggle={onToggleRisk}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}