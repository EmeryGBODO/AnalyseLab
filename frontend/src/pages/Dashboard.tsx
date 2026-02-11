import { useEffect, useState } from 'react';
import { KPICard } from '../components/ui/KPICard';
import { DataTable } from '../components/ui/DataTable';
import { LineChartWrapper } from '../components/charts/LineChartWrapper';
import { BarChartWrapper } from '../components/charts/BarChartWrapper';
import { Loader } from '../components/ui/Loader';
import { api } from '../services/api';
import { formatNumber, formatRelativeTime } from '../utils/helpers';
import type { KPI, Dataset } from '../types';

export function Dashboard() {
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState<{
    totalRecords: number;
    totalAnomalies: number;
    successRate: number;
    lastAnalysis: string;
    recentDatasets: Dataset[];
    trendsData: unknown[];
  } | null>(null);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      setLoading(true);
      const data = await api.getDashboardStats();
      setStats(data);
    } catch (error) {
      console.error('Failed to load dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <Loader size="lg" />
      </div>
    );
  }

  const kpis: KPI[] = [
    {
      label: 'Total Records',
      value: formatNumber(stats?.totalRecords || 0),
      change: 12.5,
      trend: 'up',
    },
    {
      label: 'Anomalies Detected',
      value: formatNumber(stats?.totalAnomalies || 0),
      change: 3.2,
      trend: 'down',
    },
    {
      label: 'Success Rate',
      value: `${(stats?.successRate || 0).toFixed(1)}%`,
      change: 5.1,
      trend: 'up',
    },
    {
      label: 'Last Analysis',
      value: formatRelativeTime(stats?.lastAnalysis || new Date().toISOString()),
    },
  ];

  const tableColumns = [
    { key: 'name', label: 'Dataset', sortable: true },
    { key: 'row_count', label: 'Rows', sortable: true },
    { key: 'status', label: 'Status', sortable: true, render: (value: unknown) => (
      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
        value === 'analyzed' ? 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300' :
        value === 'processing' ? 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300' :
        value === 'error' ? 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300' :
        'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300'
      }`}>
        {String(value)}
      </span>
    )},
    { key: 'uploaded_at', label: 'Uploaded', sortable: true, render: (value: unknown) => formatRelativeTime(String(value)) },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
          Dashboard
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Overview of your data analysis and monitoring
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {kpis.map((kpi, index) => (
          <KPICard key={index} kpi={kpi} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6 border border-gray-200 dark:border-gray-700">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Activity Over Time
          </h2>
          <LineChartWrapper
            data={stats?.trendsData || []}
            xKey="date"
            lines={[
              { key: 'activity', color: '#3b82f6', label: 'Activity' },
              { key: 'success', color: '#10b981', label: 'Success' },
            ]}
            height={280}
          />
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6 border border-gray-200 dark:border-gray-700">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Distribution
          </h2>
          <BarChartWrapper
            data={stats?.trendsData?.slice(0, 7) || []}
            xKey="date"
            bars={[
              { key: 'activity', color: '#3b82f6', label: 'Total' },
              { key: 'errors', color: '#ef4444', label: 'Errors' },
            ]}
            height={280}
          />
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6 border border-gray-200 dark:border-gray-700">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Recent Datasets
        </h2>
        <DataTable
          columns={tableColumns}
          data={stats?.recentDatasets || []}
          emptyMessage="No datasets uploaded yet"
        />
      </div>
    </div>
  );
}
