import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { Measurement, Alert } from '../backend';
import { AlertStatus } from '../backend';

export function useMeasurements() {
  const { actor, isFetching } = useActor();

  return useQuery<Measurement[]>({
    queryKey: ['measurements'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listMeasurements();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useMeasurement(id: bigint | null) {
  const { actor, isFetching } = useActor();

  return useQuery<Measurement | null>({
    queryKey: ['measurement', id?.toString()],
    queryFn: async () => {
      if (!actor || !id) return null;
      return actor.getMeasurement(id);
    },
    enabled: !!actor && !isFetching && id !== null,
  });
}

export function useCreateMeasurement() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: {
      timestamp: bigint;
      locationLabel: string;
      pH: number;
      turbidity: number;
      DO: number;
      nitrate: number;
      temp: number;
      coliform: number;
    }) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.createMeasurement(
        data.timestamp,
        data.locationLabel,
        data.pH,
        data.turbidity,
        data.DO,
        data.nitrate,
        data.temp,
        data.coliform
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['measurements'] });
      queryClient.invalidateQueries({ queryKey: ['alerts'] });
    },
  });
}

export function useDeleteMeasurement() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.deleteMeasurement(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['measurements'] });
    },
  });
}

export function useAlerts(status?: AlertStatus) {
  const { actor, isFetching } = useActor();

  return useQuery<Alert[]>({
    queryKey: ['alerts', status],
    queryFn: async () => {
      if (!actor) return [];
      if (status) {
        return actor.getAlertsByStatus(status);
      }
      const unread = await actor.getAlertsByStatus(AlertStatus.Unread);
      const acknowledged = await actor.getAlertsByStatus(AlertStatus.Acknowledged);
      return [...unread, ...acknowledged];
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAcknowledgeAlert() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (alertId: bigint) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.acknowledgeAlert(alertId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['alerts'] });
    },
  });
}
