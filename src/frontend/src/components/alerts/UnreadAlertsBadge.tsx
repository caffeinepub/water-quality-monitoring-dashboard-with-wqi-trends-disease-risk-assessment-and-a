import { Badge } from '@/components/ui/badge';
import { useAlerts } from '../../hooks/useQueries';
import { AlertStatus } from '../../backend';

export function UnreadAlertsBadge() {
  const { data: unreadAlerts } = useAlerts(AlertStatus.Unread);

  const count = unreadAlerts?.length || 0;

  if (count === 0) return null;

  return (
    <Badge variant="destructive" className="ml-auto text-xs">
      {count}
    </Badge>
  );
}
