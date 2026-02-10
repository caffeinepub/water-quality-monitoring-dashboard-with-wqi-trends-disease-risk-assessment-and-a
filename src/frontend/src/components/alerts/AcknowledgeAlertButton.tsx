import { Button } from '@/components/ui/button';
import { useAcknowledgeAlert } from '../../hooks/useQueries';
import { Check, Loader2 } from 'lucide-react';

interface AcknowledgeAlertButtonProps {
  alertId: bigint;
  onSuccess?: () => void;
}

export function AcknowledgeAlertButton({ alertId, onSuccess }: AcknowledgeAlertButtonProps) {
  const acknowledgeAlert = useAcknowledgeAlert();

  const handleAcknowledge = async () => {
    try {
      await acknowledgeAlert.mutateAsync(alertId);
      if (onSuccess) onSuccess();
    } catch (error) {
      console.error('Failed to acknowledge alert:', error);
    }
  };

  return (
    <Button
      onClick={handleAcknowledge}
      disabled={acknowledgeAlert.isPending}
      className="w-full"
    >
      {acknowledgeAlert.isPending ? (
        <Loader2 className="h-4 w-4 mr-2 animate-spin" />
      ) : (
        <Check className="h-4 w-4 mr-2" />
      )}
      Acknowledge Alert
    </Button>
  );
}
