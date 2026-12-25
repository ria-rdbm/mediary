import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import * as recordsService from '@/services/treatmentRecords';
import { useQueryKey, type QueryKeyBuilder } from '@/hooks/useQueryKey';

export function useTreatmentRecordsForMedication(medicationId: string | undefined) {
  const key = useQueryKey();
  return useQuery({
    queryKey: key('treatment-records', medicationId),
    queryFn: () => recordsService.fetchTreatmentRecordsForMedication(medicationId!),
    enabled: !!medicationId,
  });
}

export function useTreatmentRecord(id: string | undefined) {
  const key = useQueryKey();
  return useQuery({
    queryKey: key('treatment-record', id),
    queryFn: () => recordsService.fetchTreatmentRecord(id!),
    enabled: !!id,
  });
}

function invalidateAfterStockChange(queryClient: ReturnType<typeof useQueryClient>, key: QueryKeyBuilder, medicationId: string) {
  void queryClient.invalidateQueries({ queryKey: key('treatment-records', medicationId) });
  void queryClient.invalidateQueries({ queryKey: key('medications') });
  void queryClient.invalidateQueries({ queryKey: key('medication', medicationId) });
  void queryClient.invalidateQueries({ queryKey: key('stock-batches', medicationId) });
  void queryClient.invalidateQueries({ queryKey: key('stock-transactions', medicationId) });
  void queryClient.invalidateQueries({ queryKey: key('history') });
  void queryClient.invalidateQueries({ queryKey: key('medication-reminders') });
}

export function useLogTreatmentRecord() {
  const key = useQueryKey();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: recordsService.LogTreatmentInput) => recordsService.logTreatmentRecord(input),
    onSuccess: (result) => invalidateAfterStockChange(queryClient, key, result.record.medicationId),
  });
}

export function useUpdateTreatmentRecord(recordId: string) {
  const key = useQueryKey();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: recordsService.LogTreatmentInput) =>
      recordsService.updateTreatmentRecord(recordId, input),
    onSuccess: (result) => invalidateAfterStockChange(queryClient, key, result.record.medicationId),
  });
}

export function useDeleteTreatmentRecord(medicationId: string) {
  const key = useQueryKey();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (recordId: string) => recordsService.deleteTreatmentRecord(recordId),
    onSuccess: () => invalidateAfterStockChange(queryClient, key, medicationId),
  });
}

export function useRecordStockUsage(medicationId: string) {
  const key = useQueryKey();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      recordId,
      stockUsed,
      rememberAsDefault,
    }: {
      recordId: string;
      stockUsed: number;
      rememberAsDefault: boolean;
    }) => recordsService.recordStockUsage(recordId, stockUsed, rememberAsDefault),
    onSuccess: () => invalidateAfterStockChange(queryClient, key, medicationId),
  });
}
