import { useState } from 'react';
import { useMeasurements } from '../hooks/useQueries';
import { LoadingState } from '../components/states/LoadingState';
import { ErrorState } from '../components/states/ErrorState';
import { EmptyState } from '../components/states/EmptyState';
import { MeasurementsList } from '../components/measurements/MeasurementsList';
import { MeasurementDetail } from '../components/measurements/MeasurementDetail';
import { Button } from '@/components/ui/button';
import { Link } from '@tanstack/react-router';

export function MeasurementsPage() {
  const { data: measurements, isLoading, error, refetch } = useMeasurements();
  const [selectedId, setSelectedId] = useState<bigint | null>(null);

  if (isLoading) return <LoadingState />;
  if (error) return <ErrorState message="Failed to load measurements" onRetry={() => refetch()} />;
  if (!measurements || measurements.length === 0) {
    return (
      <EmptyState
        title="No Measurements Yet"
        description="Start by entering your first water quality measurement to begin monitoring."
        action={
          <Link to="/data-entry">
            <Button>Add Measurement</Button>
          </Link>
        }
      />
    );
  }

  const selectedMeasurement = selectedId
    ? measurements.find((m) => m.id === selectedId)
    : null;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Measurements</h1>
        <p className="text-muted-foreground">
          View and manage all water quality measurements.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <MeasurementsList
          measurements={measurements}
          selectedId={selectedId}
          onSelect={setSelectedId}
        />
        {selectedMeasurement && (
          <MeasurementDetail
            measurement={selectedMeasurement}
            onClose={() => setSelectedId(null)}
          />
        )}
      </div>
    </div>
  );
}
