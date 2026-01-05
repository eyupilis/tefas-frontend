// React Query hooks for TEFAS Analysis API
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api, AnalysisResponse, Fund, ApiStatus } from '@/lib/api';
import { useToast } from '@/hooks/use-toast';

// Query keys
export const queryKeys = {
    status: ['status'] as const,
    analysis: ['analysis'] as const,
    funds: ['funds'] as const,
    portfolio: ['portfolio'] as const,
    correlations: ['correlations'] as const,
    embeddings: ['embeddings'] as const,
    dataRange: ['dataRange'] as const,
};

// Hook to get API status
export function useApiStatus() {
    return useQuery<ApiStatus>({
        queryKey: queryKeys.status,
        queryFn: api.getStatus,
        refetchInterval: (data) => (data?.isRunning ? 2000 : false), // Poll when running
        retry: false,
    });
}

// Hook to get analysis results
export function useAnalysisResults() {
    return useQuery<AnalysisResponse>({
        queryKey: queryKeys.analysis,
        queryFn: api.getAnalysisResults,
        staleTime: 5 * 60 * 1000, // 5 minutes
        retry: 1,
    });
}

// Hook to get funds
export function useFunds() {
    return useQuery<Fund[]>({
        queryKey: queryKeys.funds,
        queryFn: api.getFunds,
        staleTime: 5 * 60 * 1000,
        retry: 1,
    });
}

// Hook to run analysis
export function useRunAnalysis() {
    const queryClient = useQueryClient();
    const { toast } = useToast();

    return useMutation({
        mutationFn: (segment: string = 'Low') => api.runAnalysis(segment),
        onSuccess: () => {
            toast({
                title: 'Analysis Started',
                description: 'The analysis pipeline is running. This may take a few minutes.',
            });
            // Invalidate queries to trigger refetch
            queryClient.invalidateQueries({ queryKey: queryKeys.status });
        },
        onError: (error: Error) => {
            toast({
                title: 'Analysis Failed',
                description: error.message,
                variant: 'destructive',
            });
        },
    });
}

// Hook to poll analysis completion
export function useAnalysisPolling(enabled: boolean) {
    const queryClient = useQueryClient();
    const { toast } = useToast();

    return useQuery<ApiStatus>({
        queryKey: [...queryKeys.status, 'polling'],
        queryFn: api.getStatus,
        enabled,
        refetchInterval: 2000,
        select: (data) => {
            // Check if analysis just completed
            if (!data.isRunning && data.hasResults) {
                queryClient.invalidateQueries({ queryKey: queryKeys.analysis });
                queryClient.invalidateQueries({ queryKey: queryKeys.funds });
                toast({
                    title: 'Analysis Complete',
                    description: 'The analysis has finished. Results are now available.',
                });
            }
            return data;
        },
    });
}

// Hook to get portfolio
export function usePortfolio() {
    return useQuery({
        queryKey: queryKeys.portfolio,
        queryFn: api.getPortfolio,
        staleTime: 5 * 60 * 1000,
        retry: 1,
    });
}

// Hook to get correlations
export function useCorrelations() {
    return useQuery({
        queryKey: queryKeys.correlations,
        queryFn: api.getCorrelations,
        staleTime: 5 * 60 * 1000,
        retry: 1,
    });
}

// Hook to get embeddings
export function useEmbeddings() {
    return useQuery({
        queryKey: queryKeys.embeddings,
        queryFn: api.getEmbeddings,
        staleTime: 5 * 60 * 1000,
        retry: 1,
    });
}

// Hook to get data range
export function useDataRange() {
    return useQuery({
        queryKey: queryKeys.dataRange,
        queryFn: api.getDataRange,
        staleTime: 60 * 60 * 1000, // 1 hour
    });
}
