import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import type { Alert } from '../../backend';

interface AlertsListProps {
  alerts: Alert[];
  selectedAlert: Alert | null;
  onSelectAlert: (alert: Alert) => void;
}

export function AlertsList({ alerts, selectedAlert, onSelectAlert }: AlertsListProps) {
  const getSeverityColor = (severity: string) => {
    switch (severity) {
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

  const getStatusColor = (status: string) => {
    return status === 'Unread' ? 'default' : 'secondary';
  };

  if (alerts.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Alerts</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground text-center py-8">No alerts to display.</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Alerts ({alerts.length})</CardTitle>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-[600px] pr-4">
          <div className="space-y-2">
            {alerts.map((alert) => (
              <button
                key={alert.id.toString()}
                onClick={() => onSelectAlert(alert)}
                className={`w-full text-left p-4 rounded-lg border transition-colors ${
                  selectedAlert?.id === alert.id
                    ? 'border-primary bg-primary/5'
                    : 'border-border hover:border-primary/50 hover:bg-accent/50'
                }`}
              >
                <div className="flex items-start justify-between mb-2">
                  <Badge variant={getSeverityColor(alert.severity)} className="text-xs">
                    {alert.severity}
                  </Badge>
                  <div className="flex items-center gap-2">
                    <img
                      src="/assets/generated/alerts-icons.dim_256x256.png"
                      alt="Alert"
                      className="h-4 w-4 opacity-60"
                    />
                    <Badge variant={getStatusColor(alert.status)} className="text-xs">
                      {alert.status}
                    </Badge>
                  </div>
                </div>
                <p className="text-sm font-medium mb-1">{alert.message}</p>
                <p className="text-xs text-muted-foreground">
                  {new Date(Number(alert.timestamp) / 1000000).toLocaleString()}
                </p>
              </button>
            ))}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
