import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { useDeleteMeasurement } from '../../hooks/useQueries';
import { Loader2 } from 'lucide-react';

interface DeleteMeasurementDialogProps {
  measurementId: bigint;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSuccess?: () => void;
}

export function DeleteMeasurementDialog({
  measurementId,
  open,
  onOpenChange,
  onSuccess,
}: DeleteMeasurementDialogProps) {
  const deleteMeasurement = useDeleteMeasurement();

  const handleDelete = async () => {
    try {
      await deleteMeasurement.mutateAsync(measurementId);
      onOpenChange(false);
      if (onSuccess) onSuccess();
    } catch (error) {
      console.error('Failed to delete measurement:', error);
    }
  };

  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Delete Measurement</AlertDialogTitle>
          <AlertDialogDescription>
            Are you sure you want to delete this measurement? This action cannot be undone.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel disabled={deleteMeasurement.isPending}>Cancel</AlertDialogCancel>
          <AlertDialogAction
            onClick={handleDelete}
            disabled={deleteMeasurement.isPending}
            className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
          >
            {deleteMeasurement.isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Delete
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
