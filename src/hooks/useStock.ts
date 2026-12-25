import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import * as stockService from '@/services/stock';
import { useQueryKey, type QueryKeyBuilder } from '@/hooks/useQueryKey';

export function useStockBatches(medicationId: string | undefined) {
  const key = useQueryKey();
  return useQuery({
    queryKey: key('stock-batches', medicationId),
    queryFn: () => stockService.fetchStockBatches(medicationId!),
    enabled: !!medicationId,
  });
}

export function useStockTransactions(medicationId: string | undefined) {
  const key = useQueryKey();
  return useQuery({
    queryKey: key('stock-transactions', medicationId),
    queryFn: () => stockService.fetchStockTransactions(medicationId!),
    enabled: !!medicationId,
  });
}

function invalidateStock(queryClient: ReturnType<typeof useQueryClient>, key: QueryKeyBuilder, medicationId: string) {
  void queryClient.invalidateQueries({ queryKey: key('stock-batches', medicationId) });
  void queryClient.invalidateQueries({ queryKey: key('stock-transactions', medicationId) });
  void queryClient.invalidateQueries({ queryKey: key('medications') });
  void queryClient.invalidateQueries({ queryKey: key('medication', medicationId) });
  void queryClient.invalidateQueries({ queryKey: key('history') });
}

export function useAddStockBatch(medicationId: string) {
  const key = useQueryKey();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: Omit<stockService.AddStockBatchInput, 'medicationId'>) =>
      stockService.addStockBatch({ ...input, medicationId }),
    onSuccess: () => invalidateStock(queryClient, key, medicationId),
  });
}

export function useManualStockAdjustment(medicationId: string) {
  const key = useQueryKey();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (actualStock: number) => stockService.manualStockAdjustment(medicationId, actualStock),
    onSuccess: () => invalidateStock(queryClient, key, medicationId),
  });
}

export function useDeleteStockTransaction(medicationId: string) {
  const key = useQueryKey();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (transactionId: string) => stockService.deleteStockTransaction(transactionId),
    onSuccess: () => invalidateStock(queryClient, key, medicationId),
  });
}

export function useUpdateBatchDetails(medicationId: string) {
  const key = useQueryKey();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ batchId, ...details }: { batchId: string; expiryDate: string | null; batchNumber: string | null; barcode: string | null }) =>
      stockService.updateBatchDetails(batchId, details),
    onSuccess: () => invalidateStock(queryClient, key, medicationId),
  });
}

export function useDiscardStockBatch(medicationId: string) {
  const key = useQueryKey();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (batchId: string) => stockService.discardStockBatch(batchId),
    onSuccess: () => invalidateStock(queryClient, key, medicationId),
  });
}
