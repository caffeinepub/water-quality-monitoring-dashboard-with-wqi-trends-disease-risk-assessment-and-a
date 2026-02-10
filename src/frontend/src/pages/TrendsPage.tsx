import { useMeasurements } from '../hooks/useQueries';
import { LoadingState } from '../components/states/LoadingState';
import { ErrorState } from '../components/states/ErrorState';
import { EmptyState } from '../components/states/EmptyState';
import { WQIFilters } from '../components/trends/WQIFilters';
import { WQILineChart } from '../components/trends/WQILineChart';
import { WQISummaryStats } from '../components/trends/WQISummaryStats';
import { useState, useMemo } from 'react';
import { Button } from '@/components/ui/button';
import { Link } from '@tanstack/react-router';

export function TrendsPage() {
  const { data: measurements, isLoading, error, refetch } = useMeasurements();
  const [locationFilter, setLocationFilter] = useState<string>('all');
  const [dateRange, setDateRange] = useState<{ start: Date | null; end: Date | null }>({
    start: null,
    end: null,
  });

  const filteredMeasurements = useMemo(() => {
    if (!measurements) return [];

    return measurements.filter((m) => {
      const matchesLocation = locationFilter === 'all' || m.locationLabel === locationFilter;
      const timestamp = new Date(Number(m.timestamp) / 1000000);
      const matchesDateRange =
        (!dateRange.start || timestamp >= dateRange.start) &&
        (!dateRange.end || timestamp <= dateRange.end);
      return matchesLocation && matchesDateRange;
    });
  }, [measurements, locationFilter, dateRange]);

  const locations = useMemo(() => {
    if (!measurements) return [];
    return Array.from(new Set(measurements.map((m) => m.locationLabel)));
  }, [measurements]);

  if (isLoading) return <LoadingState />;
  if (error) return <ErrorState message="Failed to load measurements" onRetry={() => refetch()} />;
  if (!measurements || measurements.length === 0) {
    return (
      <EmptyState
        title="No Data Available"
        description="Add measurements to view WQI trends and analytics."
        action={
          <Link to="/data-entry">
            <Button>Add Measurement</Button>
          </Link>
        }
      />
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">WQI Trends & Analytics</h1>
        <p className="text-muted-foreground">
          Visualize water quality trends over time and analyze patterns.
        </p>
      </div>

      <WQIFilters
        locations={locations}
        selectedLocation={locationFilter}
        onLocationChange={setLocationFilter}
        dateRange={dateRange}
        onDateRangeChange={setDateRange}
      />

      {filteredMeasurements.length === 0 ? (
        <EmptyState
          title="No Data Matches Filters"
          description="Try adjusting your filters to see more data."
          showImage={false}
        />
      ) : (
        <>
          <WQISummaryStats measurements={filteredMeasurements} />
          <WQILineChart measurements={filteredMeasurements} />
        </>
      )}
    </div>
  );
}
