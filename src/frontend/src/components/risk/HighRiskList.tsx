import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ExternalLink } from 'lucide-react';
import { Link } from '@tanstack/react-router';
import type { Measurement } from '../../backend';
import { useMemo } from 'react';

interface HighRiskListProps {
  measurements: Measurement[];
}

export function HighRiskList({ measurements }: HighRiskListProps) {
  const highRiskMeasurements = useMemo(() => {
    return measurements
      .filter((m) => m.diseaseRisk === 'High')
      .slice(0, 10);
  }, [measurements]);

  if (highRiskMeasurements.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>High Risk Measurements</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground text-center py-8">
            No high-risk measurements found in the selected period.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>High Risk Measurements ({highRiskMeasurements.length})</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {highRiskMeasurements.map((measurement) => (
            <div
              key={measurement.id.toString()}
              className="p-4 border rounded-lg hover:border-primary/50 transition-colors"
            >
              <div className="flex items-start justify-between mb-2">
                <div>
                  <p className="font-medium">{measurement.locationLabel}</p>
                  <p className="text-xs text-muted-foreground">
                    {new Date(Number(measurement.timestamp) / 1000000).toLocaleString()}
                  </p>
                </div>
                <Badge variant="destructive">High Risk</Badge>
              </div>
              <p className="text-sm text-muted-foreground mb-2">
                {measurement.riskExplanation}
              </p>
              <Link to="/measurements">
                <Button variant="outline" size="sm">
                  <ExternalLink className="h-3 w-3 mr-1" />
                  View Details
                </Button>
              </Link>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
