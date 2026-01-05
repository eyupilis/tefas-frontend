// API client for TEFAS Fund Analysis backend
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

export interface Fund {
    id: string;
    code: string;
    name: string;
    riskScore: number;
    riskSegment: 'Low' | 'Medium' | 'High';
    volatility: number;
    maxDrawdown: number;
    sharpeRatio: number;
    hasAnomaly: boolean;
    cluster: number;
    embeddingX: number;
    embeddingY: number;
}

export interface PortfolioMetrics {
    totalReturn: number;
    annualizedReturn: number;
    sharpeRatio: number;
    maxDrawdown: number;
    winRate: number;
}

export interface PortfolioHistoryEntry {
    date: string;
    value: number;
}

export interface CorrelationEntry {
    fundA: string;
    fundB: string;
    correlation: number;
}

export interface RiskDistribution {
    segment: string;
    count: number;
    color: string;
}

export interface AnalysisResponse {
    funds: Fund[];
    portfolioMetrics: PortfolioMetrics;
    portfolioHistory: PortfolioHistoryEntry[];
    correlations: CorrelationEntry[];
    riskDistribution: RiskDistribution[];
    dateRange: string;
    disclaimer: string;
}

export interface ApiStatus {
    isRunning: boolean;
    lastRun: string | null;
    error: string | null;
    hasResults: boolean;
}

export interface DataRange {
    minDate: string;
    maxDate: string;
    totalDays: number | null;
}

// Fetch wrapper with error handling
async function fetchApi<T>(endpoint: string, options?: RequestInit): Promise<T> {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        ...options,
        headers: {
            'Content-Type': 'application/json',
            ...options?.headers,
        },
    });

    if (!response.ok) {
        const error = await response.json().catch(() => ({ detail: 'Unknown error' }));
        throw new Error(error.detail || `API error: ${response.status}`);
    }

    return response.json();
}

// API functions
export const api = {
    // Get API status
    getStatus: () => fetchApi<ApiStatus>('/api/status'),

    // Get all funds
    getFunds: () => fetchApi<Fund[]>('/api/funds'),

    // Get complete analysis results
    getAnalysisResults: () => fetchApi<AnalysisResponse>('/api/analysis/results'),

    // Run analysis pipeline
    runAnalysis: (segment: string = 'Low') =>
        fetchApi<{ message: string; segment: string }>(`/api/analysis/run?segment=${segment}`, {
            method: 'POST',
        }),

    // Get portfolio data
    getPortfolio: () =>
        fetchApi<{
            metrics: PortfolioMetrics;
            history: PortfolioHistoryEntry[];
        }>('/api/portfolio'),

    // Get correlations
    getCorrelations: () => fetchApi<CorrelationEntry[]>('/api/correlations'),

    // Get embeddings for scatter plot
    getEmbeddings: () =>
        fetchApi<{
            code: string;
            x: number;
            y: number;
            cluster: number;
            riskSegment: string;
        }[]>('/api/embeddings'),

    // Get data date range
    getDataRange: () => fetchApi<DataRange>('/api/data-range'),

    // Get figure URL
    getFigureUrl: (filename: string) => `${API_BASE_URL}/api/figures/${filename}`,
};

export default api;
