import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Tabs } from '../components/ui/Tabs';
import { Loader } from '../components/ui/Loader';
import { LineChartWrapper } from '../components/charts/LineChartWrapper';
import { BarChartWrapper } from '../components/charts/BarChartWrapper';
import { api } from '../services/api';
import { formatNumber } from '../utils/helpers';
import type { AnalysisResult, Dataset, StatisticalMetrics } from '../types';
import { AlertTriangle } from 'lucide-react';

export function AnalysisResults() {
  const [searchParams] = useSearchParams();
  const datasetId = searchParams.get('id');

  const [loading, setLoading] = useState(true);
  const [dataset, setDataset] = useState<Dataset | null>(null);
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null);

  useEffect(() => {
    if (datasetId) {
      loadAnalysis(datasetId);
    }
  }, [datasetId]);

  const loadAnalysis = async (id: string) => {
    try {
      setLoading(true);
      const [datasetData, analysisData] = await Promise.all([
        api.getDataset(id),
        api.getAnalysisResult(id),
      ]);
      setDataset(datasetData);
      setAnalysis(analysisData);
    } catch (error) {
      console.error('Failed to load analysis:', error);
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

  if (!dataset || !analysis) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500 dark:text-gray-400">
          No analysis results found. Please upload a dataset first.
        </p>
      </div>
    );
  }

  const metricsData = analysis.metrics as Record<string, StatisticalMetrics>;
  const metricsKeys = Object.keys(metricsData);

  const tabs = [
    {
      id: 'summary',
      label: 'Summary Statistics',
      content: (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {metricsKeys.map((key) => {
            const metrics = metricsData[key];
            return (
              <div
                key={key}
                className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6 border border-gray-200 dark:border-gray-700"
              >
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  {key}
                </h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Mean</span>
                    <span className="font-medium text-gray-900 dark:text-white">
                      {formatNumber(metrics.mean)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Median</span>
                    <span className="font-medium text-gray-900 dark:text-white">
                      {formatNumber(metrics.median)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Std Dev</span>
                    <span className="font-medium text-gray-900 dark:text-white">
                      {formatNumber(metrics.std_deviation)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Min</span>
                    <span className="font-medium text-gray-900 dark:text-white">
                      {formatNumber(metrics.min)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Max</span>
                    <span className="font-medium text-gray-900 dark:text-white">
                      {formatNumber(metrics.max)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Variance</span>
                    <span className="font-medium text-gray-900 dark:text-white">
                      {formatNumber(metrics.variance)}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ),
    },
    {
      id: 'charts',
      label: 'Charts',
      content: (
        <div className="space-y-6">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6 border border-gray-200 dark:border-gray-700">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Time Series Analysis
            </h3>
            <LineChartWrapper
              data={analysis.charts_data.timeSeries || []}
              xKey="date"
              lines={[
                { key: 'activity', color: '#3b82f6', label: 'Activity' },
                { key: 'success', color: '#10b981', label: 'Success' },
              ]}
              height={350}
            />
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6 border border-gray-200 dark:border-gray-700">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Distribution Analysis
            </h3>
            <BarChartWrapper
              data={analysis.charts_data.distribution || []}
              xKey="category"
              bars={[{ key: 'value', color: '#3b82f6', label: 'Count' }]}
              height={350}
            />
          </div>
        </div>
      ),
    },
    {
      id: 'anomalies',
      label: 'Anomalies',
      content: (
        <div className="space-y-4">
          {analysis.anomalies && analysis.anomalies.length > 0 ? (
            analysis.anomalies.map((anomaly) => (
              <div
                key={anomaly.id}
                className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-4 border border-gray-200 dark:border-gray-700 flex items-start gap-4"
              >
                <AlertTriangle
                  className={`w-6 h-6 flex-shrink-0 ${
                    anomaly.severity === 'high'
                      ? 'text-red-600'
                      : anomaly.severity === 'medium'
                      ? 'text-yellow-600'
                      : 'text-blue-600'
                  }`}
                />
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="font-medium text-gray-900 dark:text-white">
                      {anomaly.field}
                    </h4>
                    <span
                      className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                        anomaly.severity === 'high'
                          ? 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300'
                          : anomaly.severity === 'medium'
                          ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300'
                          : 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300'
                      }`}
                    >
                      {anomaly.severity}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {anomaly.description}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">
                    Value: {anomaly.value}
                  </p>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-12 text-gray-500 dark:text-gray-400">
              No anomalies detected
            </div>
          )}
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
          Analysis Results
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Detailed analysis for {dataset.name}
        </p>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6 border border-gray-200 dark:border-gray-700">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Dataset</p>
            <p className="text-lg font-semibold text-gray-900 dark:text-white">
              {dataset.name}
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Records</p>
            <p className="text-lg font-semibold text-gray-900 dark:text-white">
              {formatNumber(dataset.row_count)}
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Success Rate</p>
            <p className="text-lg font-semibold text-gray-900 dark:text-white">
              {analysis.success_rate.toFixed(1)}%
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Anomalies</p>
            <p className="text-lg font-semibold text-gray-900 dark:text-white">
              {analysis.anomalies?.length || 0}
            </p>
          </div>
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
        <Tabs tabs={tabs} />
      </div>
    </div>
  );
}
