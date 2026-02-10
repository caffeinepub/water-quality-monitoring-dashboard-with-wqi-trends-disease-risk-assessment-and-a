import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import type { Measurement } from '../../backend';

interface MeasurementsListProps {
  measurements: Measurement[];
  selectedId: bigint | null;
  onSelect: (id: bigint) => void;
}

export function MeasurementsList({ measurements, selectedId, onSelect }: MeasurementsListProps) {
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
    <Card>
      <CardHeader>
        <CardTitle>All Measurements ({measurements.length})</CardTitle>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-[600px] pr-4">
          <div className="space-y-2">
            {measurements.map((measurement) => (
              <button
                key={measurement.id.toString()}
                onClick={() => onSelect(measurement.id)}
                className={`w-full text-left p-4 rounded-lg border transition-colors ${
                  selectedId === measurement.id
                    ? 'border-primary bg-primary/5'
                    : 'border-border hover:border-primary/50 hover:bg-accent/50'
                }`}
              >
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <p className="font-medium">{measurement.locationLabel}</p>
                    <p className="text-xs text-muted-foreground">
                      {new Date(Number(measurement.timestamp) / 1000000).toLocaleString()}
                    </p>
                  </div>
                  <Badge variant={getRiskColor(measurement.diseaseRisk)} className="text-xs">
                    {measurement.diseaseRisk}
                  </Badge>
                </div>
                <div className="flex items-center gap-4">
                  <div>
                    <p className="text-xs text-muted-foreground">WQI</p>
                    <p className={`text-lg font-bold ${getWQIColor(measurement.wqi)}`}>
                      {measurement.wqi.toFixed(1)}
                    </p>
                  </div>
                  <div className="text-xs text-muted-foreground">
                    <span>pH: {measurement.pH.toFixed(1)}</span>
                    {' • '}
                    <span>DO: {measurement.DO.toFixed(1)}</span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
