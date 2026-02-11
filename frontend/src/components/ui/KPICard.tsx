import { TrendingUp, TrendingDown } from 'lucide-react';
import type { KPI } from '../../types';

interface KPICardProps {
  kpi: KPI;
}

export function KPICard({ kpi }: KPICardProps) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6 border border-gray-200 dark:border-gray-700 transition-all hover:shadow-md">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">
            {kpi.label}
          </p>
          <p className="text-3xl font-bold text-gray-900 dark:text-white">
            {kpi.value}
          </p>
        </div>
        {kpi.trend && (
          <div
            className={`flex items-center gap-1 px-2 py-1 rounded-full text-sm font-medium ${
              kpi.trend === 'up'
                ? 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300'
                : kpi.trend === 'down'
                ? 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300'
                : 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300'
            }`}
          >
            {kpi.trend === 'up' ? (
              <TrendingUp className="w-4 h-4" />
            ) : kpi.trend === 'down' ? (
              <TrendingDown className="w-4 h-4" />
            ) : null}
            {kpi.change !== undefined && `${Math.abs(kpi.change)}%`}
          </div>
        )}
      </div>
    </div>
  );
}
