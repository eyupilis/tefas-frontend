import { useState, useCallback } from 'react';
import { TrendingUp } from 'lucide-react';
import { Header } from '@/components/dashboard/Header';
import { SummaryCards } from '@/components/dashboard/SummaryCards';
import { RiskProfileChart } from '@/components/dashboard/RiskProfileChart';
import { CorrelationSection } from '@/components/dashboard/CorrelationSection';
import { PortfolioSimulation } from '@/components/dashboard/PortfolioSimulation';
import { FundTable } from '@/components/dashboard/FundTable';
import { Footer } from '@/components/dashboard/Footer';
import { ModuleInfo, MODULE_INFO } from '@/components/dashboard/ModuleInfo';
import { AIAnalyzer } from '@/components/dashboard/AIAnalyzer';
import { TechnicalDetails } from '@/components/dashboard/TechnicalDetails';
import { funds as mockFunds } from '@/data/mockData';
import { useAnalysisResults, useRunAnalysis, useApiStatus } from '@/hooks/useAnalysis';
import { Fund } from '@/lib/api';

const Index = () => {
  const [selectedFund, setSelectedFund] = useState<string | null>(null);
  const [riskFilter, setRiskFilter] = useState<'All' | 'Low' | 'Medium' | 'High'>('All');

  // API hooks
  const { data: status } = useApiStatus();
  const { data: analysisData, isLoading: isLoadingAnalysis, error: analysisError } = useAnalysisResults();
  const runAnalysisMutation = useRunAnalysis();

  // Determine if we're loading
  const isLoading = runAnalysisMutation.isPending || status?.isRunning || isLoadingAnalysis;

  // Use API data (no mock fallback)
  const funds = analysisData?.funds || [];
  const hasData = funds.length > 0;

  const dateRange = analysisData?.dateRange || "No Analysis Data";



  const handleRunAnalysis = useCallback(() => {
    runAnalysisMutation.mutate('Low');
  }, [runAnalysisMutation]);

  const handleSelectFund = useCallback((code: string) => {
    setSelectedFund(prev => prev === code ? null : code);
  }, []);

  const filteredFunds = riskFilter === 'All'
    ? funds
    : funds.filter(f => f.riskSegment === riskFilter);

  // Show API connection status
  const showApiWarning = analysisError && !analysisData;

  return (
    <div className="min-h-screen bg-background p-4 md:p-6 lg:p-8">
      <div className="max-w-[1600px] mx-auto">
        {showApiWarning && (
          <div className="mb-4 p-3 bg-yellow-500/10 border border-yellow-500/30 rounded-lg text-yellow-500 text-sm">
            ⚠️ API bağlantısı kurulamadı. Mock veriler gösteriliyor.
            Backend'i başlatmak için: <code className="bg-background/50 px-1 rounded">python -m uvicorn api.server:app --port 8000</code>
          </div>
        )}

        <Header onRunAnalysis={handleRunAnalysis} isLoading={isLoading} />

        {!hasData && !isLoading ? (
          <div className="text-center py-20 animate-fade-in">
            <div className="bg-secondary/30 rounded-full w-20 h-20 mx-auto flex items-center justify-center mb-6">
              <TrendingUp className="w-10 h-10 text-primary opacity-50" />
            </div>
            <h2 className="text-2xl font-bold mb-2">Analiz Sonuçları Bekleniyor</h2>
            <p className="text-muted-foreground max-w-md mx-auto mb-8">
              Fon risk analizi başlatmak için yukarıdaki "Run Analysis" butonunu kullanın.
              Analiz tamamlandığında sonuçlar burada görüntülenecektir.
            </p>
          </div>
        ) : (
          <div className="animate-fade-in">
            <SummaryCards funds={funds} dateRange={dateRange} />

            {/* Module 1: Risk Profile */}
            <section className="mt-8">
              <div className="flex items-center justify-between mb-2">
                <h2 className="text-xl font-semibold">Modül 1: Risk Profili</h2>
                <AIAnalyzer module="risk_profile" buttonText="AI Analizi" />
              </div>
              <ModuleInfo {...MODULE_INFO.risk_profile} />
              <RiskProfileChart
                funds={filteredFunds}
                selectedFund={selectedFund}
                onSelectFund={handleSelectFund}
              />
            </section>

            {/* Module 2: Correlation */}
            <section className="mt-8">
              <div className="flex items-center justify-between mb-2">
                <h2 className="text-xl font-semibold">Modül 2: Korelasyon Haritası</h2>
                <AIAnalyzer module="correlation" buttonText="AI Analizi" />
              </div>
              <ModuleInfo {...MODULE_INFO.correlation} />
              <CorrelationSection
                funds={funds}
                selectedFund={selectedFund}
                onSelectFund={handleSelectFund}
              />
            </section>

            {/* Module 3: Portfolio Simulation */}
            <section className="mt-8">
              <div className="flex items-center justify-between mb-2">
                <h2 className="text-xl font-semibold">Modül 3: Portföy Simülasyonu</h2>
                <AIAnalyzer module="portfolio" buttonText="AI Analizi" />
              </div>
              <ModuleInfo {...MODULE_INFO.portfolio} />
              <PortfolioSimulation
                funds={funds}
                riskFilter={riskFilter}
                onRiskFilterChange={setRiskFilter}
              />
            </section>

            {/* Fund Table */}
            <section className="mt-8">
              <h2 className="text-xl font-semibold mb-4">Fon Detayları</h2>
              <FundTable
                funds={filteredFunds}
                selectedFund={selectedFund}
                onSelectFund={handleSelectFund}
              />
            </section>

            {/* Technical Details */}
            <TechnicalDetails />

            <Footer />
          </div>
        )}
      </div>
    </div>
  );
};

export default Index;
