export interface Dataset {
  id: number;
  filename: string;
  file_type: 'csv' | 'json';
  row_count: number;
  column_count: number;
  status: 'uploaded' | 'processing' | 'analyzed' | 'error';
  uploaded_at: string;
  file_path?: string;
}

export interface UploadResponse {
  dataset_id: number;
  filename: string;
  file_type: string;
  row_count: number;
  column_count: number;
  uploaded_at: string;
  status: string;
}

export interface DatasetInfo {
  filename: string;
  row_count: number;
  column_count: number;
  uploaded_at: string;
}

export interface RCSProcessMetrics {
  total_fiches: number;
  fiches_with_rcs: number;
  rcs_completion_rate: number;
  fiches_blocked: number;
  avg_process_time: number;
}

export interface BlockingMessagesMetrics {
  rcs_not_sent_after_2_calls: number;
  activity_not_modified: number;
  attempts_not_reset: number;
  no_callback_after_completion: number;
  total_blocking_issues: number;
}

export interface LatencyMetrics {
  avg_rcs_to_callback: number;
  median_rcs_to_callback: number;
  min_latency: number;
  max_latency: number;
  std_deviation: number;
  latencies_above_threshold: number;
}

export interface AnalysisResult {
  dataset_id?: number;  // Optional for backward compatibility
  dataset_info: DatasetInfo;
  rcs_process: RCSProcessMetrics;
  blocking_messages: BlockingMessagesMetrics;
  latency: LatencyMetrics;
  anomalies: Anomaly[];
  charts_data: Record<string, unknown>;
  analyzed_at: string;
}

export interface TimeSeriesData {
  timestamp: string;
  value: number;
  label?: string;
}

export interface DistributionData {
  category: string;
  value: number;
  percentage?: number;
}

export interface TrendData {
  date: string;
  activity: number;
  success: number;
  errors: number;
}

export interface Anomaly {
  id: string;
  field: string;
  value: number | string;
  severity: 'low' | 'medium' | 'high';
  description: string;
  timestamp: string;
}

export interface KPI {
  label: string;
  value: string | number;
  change?: number;
  trend?: 'up' | 'down' | 'neutral';
  icon?: string;
}

export interface UploadedFile {
  file: File;
  progress: number;
  status: 'pending' | 'uploading' | 'complete' | 'error';
  error?: string;
}

export interface ThemeSettings {
  mode: 'light' | 'dark';
}

export interface AppSettings {
  apiEndpoint: string;
  theme: ThemeSettings;
  autoRefresh: boolean;
  refreshInterval: number;
}

export interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  message: string;
  duration?: number;
}

export interface DataTableColumn {
  key: string;
  label: string;
  sortable?: boolean;
  render?: (value: unknown, row: unknown) => React.ReactNode;
}

export interface ChartConfig {
  type: 'line' | 'bar' | 'area' | 'pie';
  data: unknown[];
  xKey?: string;
  yKey?: string;
  title?: string;
  height?: number;
}
