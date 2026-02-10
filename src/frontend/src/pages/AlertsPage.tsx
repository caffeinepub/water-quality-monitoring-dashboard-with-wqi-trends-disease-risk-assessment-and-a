import { useState } from 'react';
import { useAlerts } from '../hooks/useQueries';
import { LoadingState } from '../components/states/LoadingState';
import { ErrorState } from '../components/states/ErrorState';
import { EmptyState } from '../components/states/EmptyState';
import { AlertsList } from '../components/alerts/AlertsList';
import { AlertDetail } from '../components/alerts/AlertDetail';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { AlertStatus, type Alert } from '../backend';
import { Button } from '@/components/ui/button';
import { Link } from '@tanstack/react-router';

export function AlertsPage() {
  const [selectedAlert, setSelectedAlert] = useState<Alert | null>(null);
  const [activeTab, setActiveTab] = useState<'unread' | 'acknowledged'>('unread');

  const { data: unreadAlerts, isLoading: unreadLoading, error: unreadError, refetch: refetchUnread } = useAlerts(AlertStatus.Unread);
  const { data: acknowledgedAlerts, isLoading: ackLoading, error: ackError, refetch: refetchAck } = useAlerts(AlertStatus.Acknowledged);

  const isLoading = unreadLoading || ackLoading;
  const error = unreadError || ackError;

  if (isLoading) return <LoadingState />;
  if (error) return <ErrorState message="Failed to load alerts" onRetry={() => { refetchUnread(); refetchAck(); }} />;

  const hasAnyAlerts = (unreadAlerts && unreadAlerts.length > 0) || (acknowledgedAlerts && acknowledgedAlerts.length > 0);

  if (!hasAnyAlerts) {
    return (
      <EmptyState
        title="No Alerts"
        description="Alerts will appear here when measurements trigger risk thresholds."
        action={
          <Link to="/data-entry">
            <Button>Add Measurement</Button>
          </Link>
        }
        showImage={false}
      />
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Alerts Center</h1>
        <p className="text-muted-foreground">
          Monitor and manage water quality alerts.
        </p>
      </div>

      <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as 'unread' | 'acknowledged')}>
        <TabsList>
          <TabsTrigger value="unread">
            Unread {unreadAlerts && unreadAlerts.length > 0 && `(${unreadAlerts.length})`}
          </TabsTrigger>
          <TabsTrigger value="acknowledged">
            Acknowledged {acknowledgedAlerts && acknowledgedAlerts.length > 0 && `(${acknowledgedAlerts.length})`}
          </TabsTrigger>
        </TabsList>

        <TabsContent value="unread" className="mt-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <AlertsList
              alerts={unreadAlerts || []}
              selectedAlert={selectedAlert}
              onSelectAlert={setSelectedAlert}
            />
            {selectedAlert && (
              <AlertDetail
                alert={selectedAlert}
                onClose={() => setSelectedAlert(null)}
              />
            )}
          </div>
        </TabsContent>

        <TabsContent value="acknowledged" className="mt-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <AlertsList
              alerts={acknowledgedAlerts || []}
              selectedAlert={selectedAlert}
              onSelectAlert={setSelectedAlert}
            />
            {selectedAlert && (
              <AlertDetail
                alert={selectedAlert}
                onClose={() => setSelectedAlert(null)}
              />
            )}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
