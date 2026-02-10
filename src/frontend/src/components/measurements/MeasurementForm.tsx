import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useCreateMeasurement } from '../../hooks/useQueries';
import { Loader2, MapPin } from 'lucide-react';
import { FieldInfoTooltip } from './FieldInfoTooltip';

interface MeasurementFormData {
  locationLabel: string;
  timestamp: string;
  pH: string;
  turbidity: string;
  DO: string;
  nitrate: string;
  temp: string;
  coliform: string;
}

interface MeasurementFormProps {
  onSuccess?: (id: bigint) => void;
}

export function MeasurementForm({ onSuccess }: MeasurementFormProps) {
  const { register, handleSubmit, formState: { errors }, reset, setValue } = useForm<MeasurementFormData>();
  const createMeasurement = useCreateMeasurement();
  const [locationLoading, setLocationLoading] = useState(false);
  const [locationError, setLocationError] = useState<string | null>(null);

  const handleUseCurrentLocation = () => {
    setLocationError(null);

    if (!navigator.geolocation) {
      setLocationError('Geolocation is not supported by your browser.');
      return;
    }

    setLocationLoading(true);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const lat = position.coords.latitude.toFixed(4);
        const lng = position.coords.longitude.toFixed(4);
        setValue('locationLabel', `${lat}, ${lng}`);
        setLocationLoading(false);
      },
      (error) => {
        setLocationLoading(false);
        switch (error.code) {
          case error.PERMISSION_DENIED:
            setLocationError('Location permission denied. Please enable location access in your browser settings.');
            break;
          case error.POSITION_UNAVAILABLE:
            setLocationError('Location information is unavailable. Please try again.');
            break;
          case error.TIMEOUT:
            setLocationError('Location request timed out. Please try again.');
            break;
          default:
            setLocationError('An unknown error occurred while getting your location.');
            break;
        }
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0,
      }
    );
  };

  const onSubmit = async (data: MeasurementFormData) => {
    try {
      const timestamp = BigInt(new Date(data.timestamp).getTime() * 1000000);
      const id = await createMeasurement.mutateAsync({
        timestamp,
        locationLabel: data.locationLabel,
        pH: parseFloat(data.pH),
        turbidity: parseFloat(data.turbidity),
        DO: parseFloat(data.DO),
        nitrate: parseFloat(data.nitrate),
        temp: parseFloat(data.temp),
        coliform: parseFloat(data.coliform),
      });
      reset();
      setLocationError(null);
      if (onSuccess) onSuccess(id);
    } catch (error) {
      console.error('Failed to create measurement:', error);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>New Measurement</CardTitle>
        <CardDescription>
          Enter all required water quality parameters for analysis.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <div className="flex items-center">
                <Label htmlFor="locationLabel">Location *</Label>
                <FieldInfoTooltip
                  fieldName="Location"
                  content="The geographic location or sampling site where the water quality measurement was taken. You can enter a descriptive name or use coordinates."
                />
              </div>
              <div className="flex gap-2">
                <Input
                  id="locationLabel"
                  {...register('locationLabel', { required: 'Location is required' })}
                  placeholder="e.g., River Station A"
                  className="flex-1"
                />
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  onClick={handleUseCurrentLocation}
                  disabled={locationLoading}
                  title="Use current location"
                >
                  {locationLoading ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <MapPin className="h-4 w-4" />
                  )}
                </Button>
              </div>
              {errors.locationLabel && (
                <p className="text-sm text-destructive">{errors.locationLabel.message}</p>
              )}
              {locationError && (
                <p className="text-sm text-destructive">{locationError}</p>
              )}
            </div>

            <div className="space-y-2">
              <div className="flex items-center">
                <Label htmlFor="timestamp">Date & Time *</Label>
                <FieldInfoTooltip
                  fieldName="Date & Time"
                  content="The date and time when the water sample was collected. Accurate timestamps help track water quality trends over time."
                />
              </div>
              <Input
                id="timestamp"
                type="datetime-local"
                {...register('timestamp', { required: 'Timestamp is required' })}
                defaultValue={new Date().toISOString().slice(0, 16)}
              />
              {errors.timestamp && (
                <p className="text-sm text-destructive">{errors.timestamp.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <div className="flex items-center">
                <Label htmlFor="pH">pH *</Label>
                <FieldInfoTooltip
                  fieldName="pH"
                  content="Measures the acidity or alkalinity of water on a scale of 0-14. Safe drinking water typically has a pH between 6.5 and 8.5. Values outside this range can indicate contamination or chemical imbalance."
                />
              </div>
              <Input
                id="pH"
                type="number"
                step="0.1"
                {...register('pH', {
                  required: 'pH is required',
                  min: { value: 0, message: 'pH must be positive' },
                  max: { value: 14, message: 'pH must be ≤ 14' },
                })}
                placeholder="6.5 - 8.5"
              />
              {errors.pH && <p className="text-sm text-destructive">{errors.pH.message}</p>}
            </div>

            <div className="space-y-2">
              <div className="flex items-center">
                <Label htmlFor="turbidity">Turbidity (NTU) *</Label>
                <FieldInfoTooltip
                  fieldName="Turbidity"
                  content="Measures water clarity in Nephelometric Turbidity Units (NTU). High turbidity indicates suspended particles that can harbor pathogens. Good water quality has turbidity below 5 NTU."
                />
              </div>
              <Input
                id="turbidity"
                type="number"
                step="0.1"
                {...register('turbidity', {
                  required: 'Turbidity is required',
                  min: { value: 0, message: 'Turbidity must be positive' },
                })}
                placeholder="< 5 NTU"
              />
              {errors.turbidity && (
                <p className="text-sm text-destructive">{errors.turbidity.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <div className="flex items-center">
                <Label htmlFor="DO">Dissolved Oxygen (mg/L) *</Label>
                <FieldInfoTooltip
                  fieldName="Dissolved Oxygen"
                  content="Measures the amount of oxygen dissolved in water in milligrams per liter (mg/L). Essential for aquatic life and indicates water's ability to support ecosystems. Healthy water typically has DO above 7 mg/L."
                />
              </div>
              <Input
                id="DO"
                type="number"
                step="0.1"
                {...register('DO', {
                  required: 'Dissolved Oxygen is required',
                  min: { value: 0, message: 'DO must be positive' },
                })}
                placeholder="> 7 mg/L"
              />
              {errors.DO && <p className="text-sm text-destructive">{errors.DO.message}</p>}
            </div>

            <div className="space-y-2">
              <div className="flex items-center">
                <Label htmlFor="nitrate">Nitrate (mg/L) *</Label>
                <FieldInfoTooltip
                  fieldName="Nitrate"
                  content="Measures nitrogen compounds in milligrams per liter (mg/L). High nitrate levels can indicate agricultural runoff or sewage contamination. Safe levels are typically below 10 mg/L."
                />
              </div>
              <Input
                id="nitrate"
                type="number"
                step="0.1"
                {...register('nitrate', {
                  required: 'Nitrate is required',
                  min: { value: 0, message: 'Nitrate must be positive' },
                })}
                placeholder="< 10 mg/L"
              />
              {errors.nitrate && (
                <p className="text-sm text-destructive">{errors.nitrate.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <div className="flex items-center">
                <Label htmlFor="temp">Temperature (°C) *</Label>
                <FieldInfoTooltip
                  fieldName="Temperature"
                  content="Water temperature in degrees Celsius (°C). Affects dissolved oxygen levels and biological activity. Optimal range for most aquatic life is 15-22°C."
                />
              </div>
              <Input
                id="temp"
                type="number"
                step="0.1"
                {...register('temp', {
                  required: 'Temperature is required',
                })}
                placeholder="15 - 22 °C"
              />
              {errors.temp && <p className="text-sm text-destructive">{errors.temp.message}</p>}
            </div>

            <div className="space-y-2">
              <div className="flex items-center">
                <Label htmlFor="coliform">Total Coliform (CFU/100mL) *</Label>
                <FieldInfoTooltip
                  fieldName="Total Coliform"
                  content="Measures bacterial count in Colony Forming Units per 100 milliliters (CFU/100mL). Indicates fecal contamination and potential presence of disease-causing pathogens. Safe water has coliform below 1 CFU/100mL."
                />
              </div>
              <Input
                id="coliform"
                type="number"
                step="0.1"
                {...register('coliform', {
                  required: 'Total Coliform is required',
                  min: { value: 0, message: 'Coliform must be positive' },
                })}
                placeholder="< 1 CFU/100mL"
              />
              {errors.coliform && (
                <p className="text-sm text-destructive">{errors.coliform.message}</p>
              )}
            </div>
          </div>

          <Button type="submit" disabled={createMeasurement.isPending} className="w-full">
            {createMeasurement.isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Save Measurement
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
