import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { deleteInsight, getInsights } from '../services/insights';
import { createTicketFromInsight } from '../services/tickets';
import type { Insight } from '../types/insight';

const insightsQueryKey = ['insights'];

function sortByNewest(insights: Insight[]) {
  return [...insights].sort(
    (first, second) =>
      new Date(second.criadoEm).getTime() - new Date(first.criadoEm).getTime(),
  );
}

export function useInsights() {
  const queryClient = useQueryClient();

  const insightsQuery = useQuery({
    queryKey: insightsQueryKey,
    queryFn: getInsights,
    enabled: false,
    select: sortByNewest,
  });

  const deleteInsightMutation = useMutation({
    mutationFn: deleteInsight,
    onSuccess: (_, deletedId) => {
      queryClient.setQueryData<Insight[]>(insightsQueryKey, (currentInsights) =>
        currentInsights?.filter((insight) => insight.id !== deletedId) ?? [],
      );
    },
  });

  const createTicketMutation = useMutation({
    mutationFn: createTicketFromInsight,
  });

  return {
    insights: insightsQuery.data ?? [],
    hasLoaded: insightsQuery.isFetched,
    isLoading: insightsQuery.isFetching,
    isDeleting: deleteInsightMutation.isPending,
    isCreatingTicket: createTicketMutation.isPending,
    loadInsights: insightsQuery.refetch,
    deleteInsight: deleteInsightMutation.mutateAsync,
    createTicket: createTicketMutation.mutateAsync,
    error: insightsQuery.error,
  };
}
