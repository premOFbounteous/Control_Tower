// src/components/PolicyList.tsx
import type { PolicyGroup } from '../data/types';
import PolicyItem from './PolicyItem';

interface PolicyListProps {
  groups: PolicyGroup[];
  selectedPolicies: Set<string>;
  onTogglePolicy: (id: string) => void;
}

export default function PolicyList({
  groups,
  selectedPolicies,
  onTogglePolicy,
}: PolicyListProps) {
  return (
    <div className="space-y-6">
      {groups.map((group) => (
        <div key={group.groupName}>
          <h4 className="mb-2 text-sm font-semibold uppercase text-gray-500">
            {group.groupName}
          </h4>
          <div className="space-y-1">
            {group.policies.map((policy) => (
              <PolicyItem
                key={policy.id}
                policy={policy}
                isSelected={selectedPolicies.has(policy.id)}
                onToggle={onTogglePolicy}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}