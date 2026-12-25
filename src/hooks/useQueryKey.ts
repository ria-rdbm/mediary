import { useCallback } from 'react';
import { useAuth } from '@/context/AuthProvider';

export type QueryKeyBuilder = (...parts: unknown[]) => unknown[];

/**
 * Builds React Query keys scoped to the signed-in user, e.g.
 * `key('medications', status)` -> `[userId, 'medications', status]`.
 * Every query that returns account data must use this so cached data can
 * never be served to a different account. Prefix matching still works for
 * invalidation: `key('medications')` matches `key('medications', 'active')`.
 */
export function useQueryKey(): QueryKeyBuilder {
  const { userId } = useAuth();
  return useCallback((...parts) => [userId, ...parts], [userId]);
}
