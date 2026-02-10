import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { Measurement } from '../../backend';
import { useMemo } from 'react';

interface RiskDistributionProps {
  measurements: Measurement[];
}

export function RiskDistribution({ measurements }: RiskDistributionProps) {
  const distribution = useMemo(() => {
    const counts = { Low: 0, Moderate: 0, High: 0 };
    measurements.forEach((m) => {
      counts[m.diseaseRisk]++;
    });
    return counts;
  }, [measurements]);

  const total = measurements.length;

  const riskLevels = [
    { level: 'Low', count: distribution.Low, color: 'secondary', bgColor: 'bg-secondary' },
    { level: 'Moderate', count: distribution.Moderate, color: 'default', bgColor: 'bg-primary/20' },
    { level: 'High', count: distribution.High, color: 'destructive', bgColor: 'bg-destructive' },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Risk Distribution</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {riskLevels.map((risk) => {
            const percentage = total > 0 ? (risk.count / total) * 100 : 0;
            return (
              <div key={risk.level}>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <Badge variant={risk.color as any}>{risk.level}</Badge>
                    <span className="text-sm text-muted-foreground">
                      {risk.count} measurement{risk.count !== 1 ? 's' : ''}
                    </span>
                  </div>
                  <span className="text-sm font-medium">{percentage.toFixed(1)}%</span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div
                    className={`${risk.bgColor} h-2 rounded-full transition-all`}
                    style={{ width: `${percentage}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
