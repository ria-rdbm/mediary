import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import * as symptomsService from '@/services/symptoms';
import { useAuth } from '@/context/AuthProvider';
import { useQueryKey } from '@/hooks/useQueryKey';

export function useSymptoms() {
  const key = useQueryKey();
  return useQuery({ queryKey: key('symptoms'), queryFn: () => symptomsService.fetchSymptoms() });
}

export function useCreateSymptom() {
  const key = useQueryKey();
  const { userId } = useAuth();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: symptomsService.SaveSymptomInput) => symptomsService.createSymptom(userId!, input),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: key('symptoms') });
      void queryClient.invalidateQueries({ queryKey: key('history') });
    },
  });
}

export function useUpdateSymptom(id: string) {
  const key = useQueryKey();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: symptomsService.SaveSymptomInput) => symptomsService.updateSymptom(id, input),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: key('symptoms') });
      void queryClient.invalidateQueries({ queryKey: key('history') });
    },
  });
}

export function useDeleteSymptom() {
  const key = useQueryKey();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => symptomsService.deleteSymptom(id),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: key('symptoms') });
      void queryClient.invalidateQueries({ queryKey: key('history') });
    },
  });
}
