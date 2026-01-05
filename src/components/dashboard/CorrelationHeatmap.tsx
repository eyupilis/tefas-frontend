import { useCorrelations } from '@/hooks/useAnalysis';
import { Fund } from '@/lib/api';

interface CorrelationHeatmapProps {
  selectedFund: string | null;
  funds: Fund[];
}

export function CorrelationHeatmap({ selectedFund, funds }: CorrelationHeatmapProps) {
  const { data: correlations } = useCorrelations();

  // Use first 8 funds for visualization or whatever the backend returns correlations for
  // Backend returns correlations for specific funds, so we should use those codes
  const uniqueCodes = Array.from(new Set(correlations?.map(c => c.fundA) || []));
  const displayCodes = uniqueCodes.length > 0 ? uniqueCodes : funds.slice(0, 8).map(f => f.code);

  const getCorrelationColor = (corr: number) => {
    if (corr >= 0.7) return 'bg-chart-4/90';
    if (corr >= 0.4) return 'bg-chart-4/50';
    if (corr >= 0.1) return 'bg-chart-3/30';
    if (corr >= -0.1) return 'bg-secondary';
    if (corr >= -0.4) return 'bg-chart-5/30';
    if (corr >= -0.7) return 'bg-chart-5/50';
    return 'bg-chart-5/90';
  };

  const getCorrelation = (fundA: string, fundB: string) => {
    const entry = correlations?.find(
      c => (c.fundA === fundA && c.fundB === fundB) || (c.fundA === fundB && c.fundB === fundA)
    );
    return entry?.correlation ?? 0;
  };

  return (
    <div className="h-full">
      <h3 className="text-sm font-medium text-muted-foreground mb-3">Correlation Matrix</h3>

      <div className="overflow-x-auto scrollbar-thin">
        <div className="min-w-[320px]">
          {/* Header Row */}
          <div className="flex">
            <div className="w-10 h-6" />
            {displayCodes.map(code => (
              <div
                key={code}
                className={`w-10 h-6 flex items-center justify-center text-[10px] font-medium ${selectedFund === code ? 'text-primary' : 'text-muted-foreground'
                  }`}
              >
                {code}
              </div>
            ))}
          </div>

          {/* Matrix Rows */}
          {displayCodes.map(rowCode => (
            <div key={rowCode} className="flex">
              <div
                className={`w-10 h-10 flex items-center justify-center text-[10px] font-medium ${selectedFund === rowCode ? 'text-primary' : 'text-muted-foreground'
                  }`}
              >
                {rowCode}
              </div>
              {displayCodes.map(colCode => {
                const corr = getCorrelation(rowCode, colCode);
                const isHighlighted = selectedFund === rowCode || selectedFund === colCode;
                return (
                  <div
                    key={`${rowCode}-${colCode}`}
                    className={`w-10 h-10 flex items-center justify-center text-[9px] font-medium rounded-sm m-0.5 transition-all ${getCorrelationColor(corr)
                      } ${isHighlighted ? 'ring-1 ring-primary' : ''}`}
                    title={`${rowCode} - ${colCode}: ${corr.toFixed(2)}`}
                  >
                    {corr.toFixed(1)}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      {/* Color Scale */}
      <div className="flex items-center justify-center gap-2 mt-4">
        <span className="text-[10px] text-muted-foreground">-1</span>
        <div className="flex h-3 rounded overflow-hidden">
          <div className="w-6 bg-chart-5/90" />
          <div className="w-6 bg-chart-5/50" />
          <div className="w-6 bg-chart-5/30" />
          <div className="w-6 bg-secondary" />
          <div className="w-6 bg-chart-3/30" />
          <div className="w-6 bg-chart-4/50" />
          <div className="w-6 bg-chart-4/90" />
        </div>
        <span className="text-[10px] text-muted-foreground">+1</span>
      </div>
    </div>
  );
}
