import { Card, CardContent } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { X } from 'lucide-react';

interface RiskFiltersProps {
  locations: string[];
  selectedLocation: string;
  onLocationChange: (location: string) => void;
  dateRange: { start: Date | null; end: Date | null };
  onDateRangeChange: (range: { start: Date | null; end: Date | null }) => void;
}

export function RiskFilters({
  locations,
  selectedLocation,
  onLocationChange,
  dateRange,
  onDateRangeChange,
}: RiskFiltersProps) {
  const handleClearFilters = () => {
    onLocationChange('all');
    onDateRangeChange({ start: null, end: null });
  };

  return (
    <Card>
      <CardContent className="pt-6">
        <div className="flex flex-wrap items-end gap-4">
          <div className="flex-1 min-w-[200px] space-y-2">
            <Label>Location</Label>
            <Select value={selectedLocation} onValueChange={onLocationChange}>
              <SelectTrigger>
                <SelectValue placeholder="All locations" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Locations</SelectItem>
                {locations.map((location) => (
                  <SelectItem key={location} value={location}>
                    {location}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="flex-1 min-w-[200px] space-y-2">
            <Label>Start Date</Label>
            <Input
              type="date"
              value={dateRange.start ? dateRange.start.toISOString().split('T')[0] : ''}
              onChange={(e) =>
                onDateRangeChange({
                  ...dateRange,
                  start: e.target.value ? new Date(e.target.value) : null,
                })
              }
            />
          </div>

          <div className="flex-1 min-w-[200px] space-y-2">
            <Label>End Date</Label>
            <Input
              type="date"
              value={dateRange.end ? dateRange.end.toISOString().split('T')[0] : ''}
              onChange={(e) =>
                onDateRangeChange({
                  ...dateRange,
                  end: e.target.value ? new Date(e.target.value) : null,
                })
              }
            />
          </div>

          <Button variant="outline" onClick={handleClearFilters}>
            <X className="h-4 w-4 mr-2" />
            Clear
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
