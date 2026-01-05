import { Fund } from '@/data/mockData';
import { EmbeddingScatter } from './EmbeddingScatter';
import { CorrelationHeatmap } from './CorrelationHeatmap';

interface CorrelationSectionProps {
  funds: Fund[];
  selectedFund: string | null;
  onSelectFund: (code: string) => void;
}

export function CorrelationSection({ funds, selectedFund, onSelectFund }: CorrelationSectionProps) {
  return (
    <div className="glass-card p-6 mb-6 animate-fade-in" style={{ animationDelay: '0.3s' }}>
      <h2 className="text-lg font-semibold text-foreground mb-4">Correlation & Embedding Analysis</h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <EmbeddingScatter
          funds={funds}
          selectedFund={selectedFund}
          onSelectFund={onSelectFund}
        />
        <CorrelationHeatmap selectedFund={selectedFund} funds={funds} />
      </div>
    </div>
  );
}
