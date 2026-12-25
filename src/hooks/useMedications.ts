import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import * as medicationsService from '@/services/medications';
import { useAuth } from '@/context/AuthProvider';
import type { MedicationStatus } from '@/constants/categories';
import { useQueryKey } from '@/hooks/useQueryKey';

export function useMedications(status?: MedicationStatus[]) {
  const key = useQueryKey();
  return useQuery({
    queryKey: key('medications', status ?? 'all'),
    queryFn: () => medicationsService.fetchMedications(status ? { status } : undefined),
  });
}

export function useMedication(id: string | undefined) {
  const key = useQueryKey();
  return useQuery({
    queryKey: key('medication', id),
    queryFn: () => medicationsService.fetchMedication(id!),
    enabled: !!id,
  });
}

export function useCreateMedication() {
  const key = useQueryKey();
  const { userId } = useAuth();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: medicationsService.CreateMedicationInput) =>
      medicationsService.createMedication(userId!, input),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: key('medications') });
    },
  });
}

export function useUpdateMedication(id: string) {
  const key = useQueryKey();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: medicationsService.UpdateMedicationInput) => medicationsService.updateMedication(id, input),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: key('medications') });
      void queryClient.invalidateQueries({ queryKey: key('medication', id) });
    },
  });
}

export function useSetMedicationStatus(id: string) {
  const key = useQueryKey();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ status, finishedAt }: { status: MedicationStatus; finishedAt?: string | null }) =>
      medicationsService.setMedicationStatus(id, status, finishedAt),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: key('medications') });
      void queryClient.invalidateQueries({ queryKey: key('medication', id) });
      void queryClient.invalidateQueries({ queryKey: key('medication-reminders', id) });
    },
  });
}

export function useDeleteMedication(id: string) {
  const key = useQueryKey();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: () => medicationsService.deleteMedication(id),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: key('medications') });
      void queryClient.removeQueries({ queryKey: key('medication', id) });
      void queryClient.invalidateQueries({ queryKey: key('medication-reminders') });
    },
  });
}
