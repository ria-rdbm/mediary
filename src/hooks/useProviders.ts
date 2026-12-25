import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import * as providersService from '@/services/providers';
import { useAuth } from '@/context/AuthProvider';
import { useQueryKey } from '@/hooks/useQueryKey';

export function useProviders() {
  const key = useQueryKey();
  return useQuery({ queryKey: key('providers'), queryFn: () => providersService.fetchProviders() });
}

export function useCreateProvider() {
  const key = useQueryKey();
  const { userId } = useAuth();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (name: string) => providersService.createProvider(userId!, name),
    onSuccess: () => void queryClient.invalidateQueries({ queryKey: key('providers') }),
  });
}

export function useUpdateProvider() {
  const key = useQueryKey();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, name }: { id: string; name: string }) => providersService.updateProvider(id, name),
    onSuccess: () => void queryClient.invalidateQueries({ queryKey: key('providers') }),
  });
}

export function useDeleteProvider() {
  const key = useQueryKey();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => providersService.deleteProvider(id),
    onSuccess: () => void queryClient.invalidateQueries({ queryKey: key('providers') }),
  });
}
