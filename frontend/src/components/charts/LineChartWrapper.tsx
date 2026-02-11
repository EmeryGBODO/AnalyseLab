import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';

interface LineChartWrapperProps {
  data: unknown[];
  xKey: string;
  lines: Array<{ key: string; color: string; label: string }>;
  height?: number;
}

export function LineChartWrapper({
  data,
  xKey,
  lines,
  height = 300,
}: LineChartWrapperProps) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <LineChart data={data} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" className="stroke-gray-200 dark:stroke-gray-700" />
        <XAxis
          dataKey={xKey}
          className="text-xs text-gray-600 dark:text-gray-400"
        />
        <YAxis className="text-xs text-gray-600 dark:text-gray-400" />
        <Tooltip
          contentStyle={{
            backgroundColor: 'rgba(255, 255, 255, 0.95)',
            border: '1px solid #e5e7eb',
            borderRadius: '8px',
          }}
        />
        <Legend />
        {lines.map((line) => (
          <Line
            key={line.key}
            type="monotone"
            dataKey={line.key}
            stroke={line.color}
            strokeWidth={2}
            dot={false}
            name={line.label}
          />
        ))}
      </LineChart>
    </ResponsiveContainer>
  );
}
