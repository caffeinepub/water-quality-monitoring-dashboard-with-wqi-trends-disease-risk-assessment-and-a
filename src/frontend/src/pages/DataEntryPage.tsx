import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { MeasurementForm } from '../components/measurements/MeasurementForm';
import { useMeasurement } from '../hooks/useQueries';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Link } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { BookOpen } from 'lucide-react';

export function DataEntryPage() {
  const [lastCreatedId, setLastCreatedId] = useState<bigint | null>(null);
  const { data: lastMeasurement } = useMeasurement(lastCreatedId);

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'High':
        return 'destructive';
      case 'Moderate':
        return 'default';
      case 'Low':
        return 'secondary';
      default:
        return 'default';
    }
  };

  const getWQIColor = (wqi: number) => {
    if (wqi >= 80) return 'text-primary';
    if (wqi >= 60) return 'text-chart-2';
    if (wqi >= 40) return 'text-yellow-600';
    return 'text-destructive';
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Water Quality Data Entry</h1>
        <p className="text-muted-foreground">
          Enter water quality measurements to compute WQI and assess disease risk.
        </p>
      </div>

      <MeasurementForm onSuccess={setLastCreatedId} />

      {lastMeasurement && (
        <Card className="border-primary/50">
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>Measurement Saved Successfully</span>
              <Link to="/measurements">
                <Button variant="outline" size="sm">
                  View All Measurements
                </Button>
              </Link>
            </CardTitle>
            <CardDescription>
              Your water quality data has been recorded and analyzed.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-muted-foreground">Location</p>
                <p className="font-medium">{lastMeasurement.locationLabel}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Timestamp</p>
                <p className="font-medium">
                  {new Date(Number(lastMeasurement.timestamp) / 1000000).toLocaleString()}
                </p>
              </div>
            </div>

            <Separator />

            <div className="space-y-3">
              <div>
                <p className="text-sm text-muted-foreground mb-2">Water Quality Index (WQI)</p>
                <p className={`text-3xl font-bold ${getWQIColor(lastMeasurement.wqi)}`}>
                  {lastMeasurement.wqi.toFixed(1)}
                </p>
                <Link to="/methodology">
                  <Button variant="link" size="sm" className="px-0">
                    <BookOpen className="h-3 w-3 mr-1" />
                    How is WQI calculated?
                  </Button>
                </Link>
              </div>

              <div>
                <p className="text-sm text-muted-foreground mb-2">Disease Risk Level</p>
                <Badge variant={getRiskColor(lastMeasurement.diseaseRisk)} className="text-sm">
                  {lastMeasurement.diseaseRisk}
                </Badge>
              </div>

              <div>
                <p className="text-sm text-muted-foreground mb-2">Risk Explanation</p>
                <p className="text-sm">{lastMeasurement.riskExplanation}</p>
                <Link to="/methodology">
                  <Button variant="link" size="sm" className="px-0">
                    <BookOpen className="h-3 w-3 mr-1" />
                    Learn about risk assessment
                  </Button>
                </Link>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
