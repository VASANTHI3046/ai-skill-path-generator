import React, { useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Area,
  AreaChart,
} from "recharts";

interface DataPoint {
  day?: string;
  month?: string;
  hours: number;
  [key: string]: string | number | undefined;
}

interface ProgressLineChartProps {
  data: DataPoint[];
  xKey: string;
  yKey: string;
  title?: string;
  showAreaFill?: boolean;
  color?: string;
  height?: number;
}

const ProgressLineChart: React.FC<ProgressLineChartProps> = ({
  data,
  xKey,
  yKey,
  title,
  showAreaFill = true,
  color = "#3B82F6",
  height = 300,
}) => {
  const [viewType, setViewType] = useState<"weekly" | "monthly">("weekly");

  const CustomTooltip = ({ active, payload, label }: {
    active?: boolean;
    payload?: Array<{ value: number }>;
    label?: string;
  }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-base-100 border border-base-300 rounded-lg shadow-lg p-3">
          <p className="font-medium text-sm">{label}</p>
          <p className="text-primary font-bold">
            {payload[0].value} hours
          </p>
        </div>
      );
    }
    return null;
  };

  const ChartComponent = showAreaFill ? AreaChart : LineChart;

  return (
    <div className="card bg-base-100 border border-base-200 shadow-sm">
      <div className="card-body">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
          {title && (
            <h3 className="card-title text-lg font-heading">{title}</h3>
          )}
          <div className="flex gap-1 bg-base-200 rounded-lg p-1">
            <button
              onClick={() => setViewType("weekly")}
              className={`btn btn-sm ${
                viewType === "weekly"
                  ? "btn-primary"
                  : "btn-ghost"
              }`}
            >
              Weekly
            </button>
            <button
              onClick={() => setViewType("monthly")}
              className={`btn btn-sm ${
                viewType === "monthly"
                  ? "btn-primary"
                  : "btn-ghost"
              }`}
            >
              Monthly
            </button>
          </div>
        </div>

        {/* Chart */}
        <div style={{ height }}>
          <ResponsiveContainer width="100%" height="100%">
            <ChartComponent data={data}>
              <defs>
                <linearGradient id="colorGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={color} stopOpacity={0.3} />
                  <stop offset="95%" stopColor={color} stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" className="stroke-base-300" />
              <XAxis
                dataKey={xKey}
                className="text-xs"
                tick={{ fill: "currentColor" }}
                tickLine={{ stroke: "currentColor" }}
                axisLine={{ stroke: "currentColor" }}
              />
              <YAxis
                className="text-xs"
                tick={{ fill: "currentColor" }}
                tickLine={{ stroke: "currentColor" }}
                axisLine={{ stroke: "currentColor" }}
              />
              <Tooltip content={<CustomTooltip />} />
              {showAreaFill ? (
                <Area
                  type="monotone"
                  dataKey={yKey}
                  stroke={color}
                  strokeWidth={2}
                  fill="url(#colorGradient)"
                />
              ) : (
                <Line
                  type="monotone"
                  dataKey={yKey}
                  stroke={color}
                  strokeWidth={2}
                  dot={{ fill: color, strokeWidth: 2 }}
                  activeDot={{ r: 6, fill: color }}
                />
              )}
            </ChartComponent>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default ProgressLineChart;
