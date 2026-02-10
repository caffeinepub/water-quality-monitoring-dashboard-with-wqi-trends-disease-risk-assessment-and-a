import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Button } from '@/components/ui/button';
import { X, Trash2, BookOpen } from 'lucide-react';
import { Link } from '@tanstack/react-router';
import type { Measurement } from '../../backend';
import { DeleteMeasurementDialog } from './DeleteMeasurementDialog';
import { useState } from 'react';

interface MeasurementDetailProps {
  measurement: Measurement;
  onClose: () => void;
}

export function MeasurementDetail({ measurement, onClose }: MeasurementDetailProps) {
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);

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
    <>
      <Card className="lg:sticky lg:top-20">
        <CardHeader>
          <div className="flex items-start justify-between">
            <CardTitle>Measurement Details</CardTitle>
            <Button variant="ghost" size="icon" onClick={onClose}>
              <X className="h-4 w-4" />
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <p className="text-sm text-muted-foreground">Location</p>
            <p className="font-medium">{measurement.locationLabel}</p>
          </div>

          <div>
            <p className="text-sm text-muted-foreground">Timestamp</p>
            <p className="font-medium">
              {new Date(Number(measurement.timestamp) / 1000000).toLocaleString()}
            </p>
          </div>

          <Separator />

          <div>
            <p className="text-sm text-muted-foreground mb-2">Water Quality Index</p>
            <p className={`text-3xl font-bold ${getWQIColor(measurement.wqi)}`}>
              {measurement.wqi.toFixed(1)}
            </p>
            <Link to="/methodology">
              <Button variant="link" size="sm" className="px-0">
                <BookOpen className="h-3 w-3 mr-1" />
                How is WQI calculated?
              </Button>
            </Link>
          </div>

          <div>
            <p className="text-sm text-muted-foreground mb-2">WQI Factor Breakdown</p>
            <div className="grid grid-cols-2 gap-2 text-sm">
              <div>
                <span className="text-muted-foreground">pH:</span>{' '}
                <span className="font-medium">{measurement.wqiFactors.phScore.toFixed(1)}</span>
              </div>
              <div>
                <span className="text-muted-foreground">Turbidity:</span>{' '}
                <span className="font-medium">{measurement.wqiFactors.turbidityScore.toFixed(1)}</span>
              </div>
              <div>
                <span className="text-muted-foreground">DO:</span>{' '}
                <span className="font-medium">{measurement.wqiFactors.doScore.toFixed(1)}</span>
              </div>
              <div>
                <span className="text-muted-foreground">Nitrate:</span>{' '}
                <span className="font-medium">{measurement.wqiFactors.nitrateScore.toFixed(1)}</span>
              </div>
              <div>
                <span className="text-muted-foreground">Temp:</span>{' '}
                <span className="font-medium">{measurement.wqiFactors.tempScore.toFixed(1)}</span>
              </div>
              <div>
                <span className="text-muted-foreground">Coliform:</span>{' '}
                <span className="font-medium">{measurement.wqiFactors.coliformScore.toFixed(1)}</span>
              </div>
            </div>
          </div>

          <Separator />

          <div>
            <p className="text-sm text-muted-foreground mb-2">Raw Parameters</p>
            <div className="grid grid-cols-2 gap-2 text-sm">
              <div>
                <span className="text-muted-foreground">pH:</span>{' '}
                <span className="font-medium">{measurement.pH.toFixed(2)}</span>
              </div>
              <div>
                <span className="text-muted-foreground">Turbidity:</span>{' '}
                <span className="font-medium">{measurement.turbidity.toFixed(2)} NTU</span>
              </div>
              <div>
                <span className="text-muted-foreground">DO:</span>{' '}
                <span className="font-medium">{measurement.DO.toFixed(2)} mg/L</span>
              </div>
              <div>
                <span className="text-muted-foreground">Nitrate:</span>{' '}
                <span className="font-medium">{measurement.nitrate.toFixed(2)} mg/L</span>
              </div>
              <div>
                <span className="text-muted-foreground">Temperature:</span>{' '}
                <span className="font-medium">{measurement.temp.toFixed(2)} °C</span>
              </div>
              <div>
                <span className="text-muted-foreground">Coliform:</span>{' '}
                <span className="font-medium">{measurement.coliform.toFixed(2)} CFU/100mL</span>
              </div>
            </div>
          </div>

          <Separator />

          <div>
            <p className="text-sm text-muted-foreground mb-2">Disease Risk</p>
            <Badge variant={getRiskColor(measurement.diseaseRisk)} className="mb-2">
              {measurement.diseaseRisk}
            </Badge>
            <p className="text-sm">{measurement.riskExplanation}</p>
            <Link to="/methodology">
              <Button variant="link" size="sm" className="px-0">
                <BookOpen className="h-3 w-3 mr-1" />
                Learn about risk assessment
              </Button>
            </Link>
          </div>

          <Separator />

          <Button
            variant="destructive"
            className="w-full"
            onClick={() => setShowDeleteDialog(true)}
          >
            <Trash2 className="h-4 w-4 mr-2" />
            Delete Measurement
          </Button>
        </CardContent>
      </Card>

      <DeleteMeasurementDialog
        measurementId={measurement.id}
        open={showDeleteDialog}
        onOpenChange={setShowDeleteDialog}
        onSuccess={onClose}
      />
    </>
  );
}
