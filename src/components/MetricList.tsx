import type { MetricGroup } from '../data/types';
import MetricItem from './MetricItem'

interface MetricListProps {
  groups: MetricGroup[];
  selectedMetrics: Set<string>;
  onToggleMetric: (id: string) => void;
}

export default function MetricList({
  groups,
  selectedMetrics,
  onToggleMetric,
}: MetricListProps) {
  return (
    <div className="space-y-6">
      {groups.map((group) => (
        <div key={group.groupName}>
          {/* Group Heading */}
          <h4 className="mb-2 text-sm font-semibold uppercase text-gray-500">
            {group.groupName}
          </h4>
          {/* List of Metrics in this Group */}
          <div className="space-y-1">
            {group.metrics.map((metric) => (
              <MetricItem
                key={metric.id}
                metric={metric}
                isSelected={selectedMetrics.has(metric.id)}
                onToggle={onToggleMetric}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}