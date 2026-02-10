import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import type { Measurement } from '../../backend';
import { TrendingUp, TrendingDown, Activity, BarChart } from 'lucide-react';

interface WQISummaryStatsProps {
  measurements: Measurement[];
}

export function WQISummaryStats({ measurements }: WQISummaryStatsProps) {
  const latest = measurements[0]?.wqi ?? 0;
  const average = measurements.reduce((sum, m) => sum + m.wqi, 0) / measurements.length;
  const min = Math.min(...measurements.map((m) => m.wqi));
  const max = Math.max(...measurements.map((m) => m.wqi));

  const stats = [
    { label: 'Latest WQI', value: latest.toFixed(1), icon: Activity, color: 'text-primary' },
    { label: 'Average WQI', value: average.toFixed(1), icon: BarChart, color: 'text-chart-2' },
    { label: 'Minimum WQI', value: min.toFixed(1), icon: TrendingDown, color: 'text-destructive' },
    { label: 'Maximum WQI', value: max.toFixed(1), icon: TrendingUp, color: 'text-chart-4' },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat) => {
        const Icon = stat.icon;
        return (
          <Card key={stat.label}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {stat.label}
              </CardTitle>
              <Icon className={`h-4 w-4 ${stat.color}`} />
            </CardHeader>
            <CardContent>
              <div className={`text-2xl font-bold ${stat.color}`}>{stat.value}</div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
