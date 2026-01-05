import { ScatterChart, Scatter, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, ZAxis } from 'recharts';
import { Fund } from '@/data/mockData';

interface EmbeddingScatterProps {
  funds: Fund[];
  selectedFund: string | null;
  onSelectFund: (code: string) => void;
}

const clusterColors = [
  'hsl(172, 66%, 50%)',
  'hsl(280, 65%, 60%)',
  'hsl(38, 92%, 50%)',
  'hsl(200, 95%, 55%)',
  'hsl(0, 84%, 60%)',
];

export function EmbeddingScatter({ funds, selectedFund, onSelectFund }: EmbeddingScatterProps) {
  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const fund = payload[0].payload;
      return (
        <div className="glass-card p-3 border border-border">
          <p className="font-semibold text-foreground">{fund.code}</p>
          <p className="text-sm text-muted-foreground">Cluster: {fund.cluster}</p>
          <p className="text-xs text-muted-foreground mt-1">
            Position: ({fund.embeddingX.toFixed(2)}, {fund.embeddingY.toFixed(2)})
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="h-full">
      <h3 className="text-sm font-medium text-muted-foreground mb-3">Fund Embedding Space</h3>
      <div className="h-[280px]">
        <ResponsiveContainer width="100%" height="100%">
          <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
            <XAxis 
              type="number" 
              dataKey="embeddingX" 
              domain={[-5, 5]}
              axisLine={{ stroke: 'hsl(217, 33%, 20%)' }}
              tickLine={false}
              tick={{ fill: 'hsl(215, 20%, 55%)', fontSize: 10 }}
            />
            <YAxis 
              type="number" 
              dataKey="embeddingY" 
              domain={[-4, 4]}
              axisLine={{ stroke: 'hsl(217, 33%, 20%)' }}
              tickLine={false}
              tick={{ fill: 'hsl(215, 20%, 55%)', fontSize: 10 }}
            />
            <ZAxis range={[80, 80]} />
            <Tooltip content={<CustomTooltip />} />
            <Scatter 
              data={funds} 
              onClick={(data) => onSelectFund(data.code)}
              style={{ cursor: 'pointer' }}
            >
              {funds.map((fund, index) => (
                <Cell 
                  key={fund.id}
                  fill={clusterColors[fund.cluster - 1]}
                  opacity={selectedFund === fund.code ? 1 : selectedFund ? 0.3 : 0.8}
                  stroke={selectedFund === fund.code ? 'hsl(210, 40%, 98%)' : 'transparent'}
                  strokeWidth={2}
                />
              ))}
            </Scatter>
          </ScatterChart>
        </ResponsiveContainer>
      </div>
      
      {/* Cluster Legend */}
      <div className="flex flex-wrap gap-3 mt-2 justify-center">
        {[1, 2, 3, 4, 5].map((cluster) => (
          <div key={cluster} className="flex items-center gap-1.5">
            <div 
              className="w-3 h-3 rounded-full" 
              style={{ backgroundColor: clusterColors[cluster - 1] }}
            />
            <span className="text-xs text-muted-foreground">Cluster {cluster}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
