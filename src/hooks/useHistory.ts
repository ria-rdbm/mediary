import { useQuery } from '@tanstack/react-query';
import * as historyService from '@/services/history';
import { useQueryKey } from '@/hooks/useQueryKey';

export function useHistory(filter: historyService.HistoryFilter) {
  const key = useQueryKey();
  return useQuery({
    queryKey: key('history', filter),
    queryFn: () => historyService.fetchHistory(filter),
  });
}
