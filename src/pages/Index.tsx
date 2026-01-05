import { useState, useCallback } from 'react';
import { Header } from '@/components/dashboard/Header';
import { SummaryCards } from '@/components/dashboard/SummaryCards';
import { RiskProfileChart } from '@/components/dashboard/RiskProfileChart';
import { CorrelationSection } from '@/components/dashboard/CorrelationSection';
import { PortfolioSimulation } from '@/components/dashboard/PortfolioSimulation';
import { FundTable } from '@/components/dashboard/FundTable';
import { Footer } from '@/components/dashboard/Footer';
import { funds } from '@/data/mockData';

const Index = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [selectedFund, setSelectedFund] = useState<string | null>(null);
  const [riskFilter, setRiskFilter] = useState<'All' | 'Low' | 'Medium' | 'High'>('All');

  const handleRunAnalysis = useCallback(() => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
    }, 2000);
  }, []);

  const handleSelectFund = useCallback((code: string) => {
    setSelectedFund(prev => prev === code ? null : code);
  }, []);

  const filteredFunds = riskFilter === 'All' 
    ? funds 
    : funds.filter(f => f.riskSegment === riskFilter);

  return (
    <div className="min-h-screen bg-background p-4 md:p-6 lg:p-8">
      <div className="max-w-[1600px] mx-auto">
        <Header onRunAnalysis={handleRunAnalysis} isLoading={isLoading} />
        
        <SummaryCards funds={funds} dateRange="Jan 01 - Dec 01, 2024" />
        
        <RiskProfileChart 
          funds={filteredFunds}
          selectedFund={selectedFund}
          onSelectFund={handleSelectFund}
        />
        
        <CorrelationSection 
          funds={funds}
          selectedFund={selectedFund}
          onSelectFund={handleSelectFund}
        />
        
        <PortfolioSimulation 
          funds={funds}
          riskFilter={riskFilter}
          onRiskFilterChange={setRiskFilter}
        />
        
        <FundTable 
          funds={filteredFunds}
          selectedFund={selectedFund}
          onSelectFund={handleSelectFund}
        />
        
        <Footer />
      </div>
    </div>
  );
};

export default Index;
