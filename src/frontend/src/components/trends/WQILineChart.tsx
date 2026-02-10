import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import type { Measurement } from '../../backend';
import { useMemo } from 'react';

interface WQILineChartProps {
  measurements: Measurement[];
}

export function WQILineChart({ measurements }: WQILineChartProps) {
  const chartData = useMemo(() => {
    return measurements
      .map((m) => ({
        timestamp: Number(m.timestamp) / 1000000,
        wqi: m.wqi,
      }))
      .sort((a, b) => a.timestamp - b.timestamp);
  }, [measurements]);

  const minWQI = Math.min(...chartData.map((d) => d.wqi));
  const maxWQI = Math.max(...chartData.map((d) => d.wqi));
  const wqiRange = maxWQI - minWQI || 1;

  const width = 800;
  const height = 400;
  const padding = { top: 20, right: 20, bottom: 60, left: 60 };
  const chartWidth = width - padding.left - padding.right;
  const chartHeight = height - padding.top - padding.bottom;

  const points = chartData.map((d, i) => {
    const x = padding.left + (i / (chartData.length - 1 || 1)) * chartWidth;
    const y = padding.top + chartHeight - ((d.wqi - minWQI) / wqiRange) * chartHeight;
    return { x, y, wqi: d.wqi, timestamp: d.timestamp };
  });

  const pathData = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');

  return (
    <Card>
      <CardHeader>
        <CardTitle>WQI Over Time</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="w-full overflow-x-auto">
          <svg width={width} height={height} className="mx-auto">
            {/* Grid lines */}
            {[0, 25, 50, 75, 100].map((value) => {
              const y = padding.top + chartHeight - ((value - minWQI) / wqiRange) * chartHeight;
              return (
                <g key={value}>
                  <line
                    x1={padding.left}
                    y1={y}
                    x2={width - padding.right}
                    y2={y}
                    stroke="currentColor"
                    strokeOpacity="0.1"
                  />
                  <text
                    x={padding.left - 10}
                    y={y + 4}
                    textAnchor="end"
                    fontSize="12"
                    fill="currentColor"
                    opacity="0.6"
                  >
                    {value}
                  </text>
                </g>
              );
            })}

            {/* Axes */}
            <line
              x1={padding.left}
              y1={padding.top}
              x2={padding.left}
              y2={height - padding.bottom}
              stroke="currentColor"
              strokeOpacity="0.3"
            />
            <line
              x1={padding.left}
              y1={height - padding.bottom}
              x2={width - padding.right}
              y2={height - padding.bottom}
              stroke="currentColor"
              strokeOpacity="0.3"
            />

            {/* Line */}
            <path
              d={pathData}
              fill="none"
              stroke="oklch(var(--primary))"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Points */}
            {points.map((p, i) => (
              <g key={i}>
                <circle cx={p.x} cy={p.y} r="4" fill="oklch(var(--primary))" />
                <title>
                  {new Date(p.timestamp).toLocaleDateString()}: WQI {p.wqi.toFixed(1)}
                </title>
              </g>
            ))}

            {/* X-axis labels */}
            {points.filter((_, i) => i % Math.ceil(points.length / 5) === 0).map((p, i) => (
              <text
                key={i}
                x={p.x}
                y={height - padding.bottom + 20}
                textAnchor="middle"
                fontSize="12"
                fill="currentColor"
                opacity="0.6"
              >
                {new Date(p.timestamp).toLocaleDateString('en-US', {
                  month: 'short',
                  day: 'numeric',
                })}
              </text>
            ))}

            {/* Axis labels */}
            <text
              x={padding.left / 2}
              y={height / 2}
              textAnchor="middle"
              fontSize="14"
              fill="currentColor"
              opacity="0.7"
              transform={`rotate(-90, ${padding.left / 2}, ${height / 2})`}
            >
              Water Quality Index
            </text>
            <text
              x={width / 2}
              y={height - 10}
              textAnchor="middle"
              fontSize="14"
              fill="currentColor"
              opacity="0.7"
            >
              Date
            </text>
          </svg>
        </div>
      </CardContent>
    </Card>
  );
}
