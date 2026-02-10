import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Button } from '@/components/ui/button';
import { X, ExternalLink } from 'lucide-react';
import { Link } from '@tanstack/react-router';
import type { Alert } from '../../backend';
import { AcknowledgeAlertButton } from './AcknowledgeAlertButton';

interface AlertDetailProps {
  alert: Alert;
  onClose: () => void;
}

export function AlertDetail({ alert, onClose }: AlertDetailProps) {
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

  return (
    <Card className="lg:sticky lg:top-20">
      <CardHeader>
        <div className="flex items-start justify-between">
          <CardTitle>Alert Details</CardTitle>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X className="h-4 w-4" />
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <p className="text-sm text-muted-foreground mb-2">Severity</p>
          <Badge variant={getSeverityColor(alert.severity)}>{alert.severity}</Badge>
        </div>

        <div>
          <p className="text-sm text-muted-foreground mb-2">Status</p>
          <Badge variant={alert.status === 'Unread' ? 'default' : 'secondary'}>
            {alert.status}
          </Badge>
        </div>

        <div>
          <p className="text-sm text-muted-foreground mb-2">Timestamp</p>
          <p className="font-medium">
            {new Date(Number(alert.timestamp) / 1000000).toLocaleString()}
          </p>
        </div>

        <Separator />

        <div>
          <p className="text-sm text-muted-foreground mb-2">Message</p>
          <p className="text-sm">{alert.message}</p>
        </div>

        <Separator />

        <div>
          <p className="text-sm text-muted-foreground mb-2">Related Measurement</p>
          <Link to="/measurements">
            <Button variant="outline" size="sm" className="w-full">
              <ExternalLink className="h-3 w-3 mr-2" />
              View Measurement #{alert.measurementId.toString()}
            </Button>
          </Link>
        </div>

        {alert.status === 'Unread' && (
          <>
            <Separator />
            <AcknowledgeAlertButton alertId={alert.id} onSuccess={onClose} />
          </>
        )}
      </CardContent>
    </Card>
  );
}
