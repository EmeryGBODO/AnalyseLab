export const formatBytes = (bytes: number, decimals = 2): string => {
  if (bytes === 0) return '0 Bytes';

  const k = 1024;
  const dm = decimals < 0 ? 0 : decimals;
  const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];

  const i = Math.floor(Math.log(bytes) / Math.log(k));

  return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
};

export const formatNumber = (num: number, decimals = 2): string => {
  return num.toLocaleString('en-US', {
    minimumFractionDigits: 0,
    maximumFractionDigits: decimals,
  });
};

export const formatDate = (date: string | Date): string => {
  const d = new Date(date);
  return d.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

export const formatRelativeTime = (date: string | Date): string => {
  const now = new Date();
  const past = new Date(date);
  const diffInSeconds = Math.floor((now.getTime() - past.getTime()) / 1000);

  if (diffInSeconds < 60) return 'Just now';
  if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m ago`;
  if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h ago`;
  if (diffInSeconds < 604800) return `${Math.floor(diffInSeconds / 86400)}d ago`;

  return formatDate(date);
};

export const parseCSV = (csvText: string): Record<string, unknown>[] => {
  const lines = csvText.split('\n').filter(line => line.trim());
  if (lines.length < 2) return [];

  const headers = lines[0].split(',').map(h => h.trim());
  const data: Record<string, unknown>[] = [];

  for (let i = 1; i < lines.length; i++) {
    const values = lines[i].split(',').map(v => v.trim());
    const row: Record<string, unknown> = {};

    headers.forEach((header, index) => {
      const value = values[index];
      row[header] = isNaN(Number(value)) ? value : Number(value);
    });

    data.push(row);
  }

  return data;
};

export const calculateStatistics = (values: number[]) => {
  const sorted = [...values].sort((a, b) => a - b);
  const n = sorted.length;

  const sum = sorted.reduce((acc, val) => acc + val, 0);
  const mean = sum / n;

  const median = n % 2 === 0
    ? (sorted[n / 2 - 1] + sorted[n / 2]) / 2
    : sorted[Math.floor(n / 2)];

  const variance = sorted.reduce((acc, val) => acc + Math.pow(val - mean, 2), 0) / n;
  const std_deviation = Math.sqrt(variance);

  const q1 = sorted[Math.floor(n * 0.25)];
  const q3 = sorted[Math.floor(n * 0.75)];

  return {
    mean,
    median,
    variance,
    std_deviation,
    min: sorted[0],
    max: sorted[n - 1],
    q1,
    q3,
    count: n,
  };
};

export const detectAnomalies = (data: Record<string, unknown>[], field: string) => {
  const values = data
    .map(row => row[field])
    .filter(val => typeof val === 'number') as number[];

  if (values.length === 0) return [];

  const stats = calculateStatistics(values);
  const threshold = stats.std_deviation * 2;

  return data
    .map((row, index) => {
      const value = row[field] as number;
      if (typeof value !== 'number') return null;

      const deviation = Math.abs(value - stats.mean);
      if (deviation > threshold) {
        return {
          id: `anomaly-${index}`,
          field,
          value,
          severity: (deviation > threshold * 1.5 ? 'high' : 'medium') as 'high' | 'medium',
          description: `Value ${value} deviates ${deviation.toFixed(2)} from mean ${stats.mean.toFixed(2)}`,
          timestamp: new Date().toISOString(),
        };
      }
      return null;
    })
    .filter(Boolean);
};

export const generateMockTimeSeriesData = (days = 30) => {
  const data = [];
  const now = new Date();

  for (let i = days; i >= 0; i--) {
    const date = new Date(now);
    date.setDate(date.getDate() - i);

    data.push({
      date: date.toISOString().split('T')[0],
      activity: Math.floor(Math.random() * 1000) + 500,
      success: Math.floor(Math.random() * 800) + 400,
      errors: Math.floor(Math.random() * 50) + 10,
    });
  }

  return data;
};

export const generateId = () => {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};

export const classNames = (...classes: (string | boolean | undefined)[]): string => {
  return classes.filter(Boolean).join(' ');
};
