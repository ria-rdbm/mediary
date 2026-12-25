import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import * as weightService from '@/services/weight';
import { useAuth } from '@/context/AuthProvider';
import { useQueryKey } from '@/hooks/useQueryKey';

export function useWeightRecords() {
  const key = useQueryKey();
  return useQuery({ queryKey: key('weight-records'), queryFn: () => weightService.fetchWeightRecords() });
}

export function useCreateWeightRecord() {
  const key = useQueryKey();
  const { userId } = useAuth();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ weightKg, recordedAt, note }: { weightKg: number; recordedAt: Date; note?: string | null }) =>
      weightService.createWeightRecord(userId!, weightKg, recordedAt, note),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: key('weight-records') });
      void queryClient.invalidateQueries({ queryKey: key('history') });
    },
  });
}

export function useUpdateWeightRecord(id: string) {
  const key = useQueryKey();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ weightKg, recordedAt, note }: { weightKg: number; recordedAt: Date; note?: string | null }) =>
      weightService.updateWeightRecord(id, weightKg, recordedAt, note),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: key('weight-records') });
      void queryClient.invalidateQueries({ queryKey: key('history') });
    },
  });
}

export function useDeleteWeightRecord() {
  const key = useQueryKey();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => weightService.deleteWeightRecord(id),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: key('weight-records') });
      void queryClient.invalidateQueries({ queryKey: key('history') });
    },
  });
}
