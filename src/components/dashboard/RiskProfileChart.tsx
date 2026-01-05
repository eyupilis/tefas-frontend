import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, PieChart, Pie, Legend } from 'recharts';
import { Fund, riskDistribution } from '@/data/mockData';

interface RiskProfileChartProps {
  funds: Fund[];
  selectedFund: string | null;
  onSelectFund: (code: string) => void;
}

export function RiskProfileChart({ funds, selectedFund, onSelectFund }: RiskProfileChartProps) {
  const sortedFunds = [...funds].sort((a, b) => b.riskScore - a.riskScore);

  const getRiskColor = (score: number) => {
    if (score < 0.33) return 'hsl(160, 84%, 39%)';
    if (score < 0.66) return 'hsl(38, 92%, 50%)';
    return 'hsl(0, 84%, 60%)';
  };

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const fund = payload[0].payload;
      return (
        <div className="glass-card p-3 border border-border">
          <p className="font-semibold text-foreground">{fund.code}</p>
          <p className="text-sm text-muted-foreground">{fund.name.slice(0, 30)}...</p>
          <p className="text-sm text-primary mt-1">
            Risk Score: <span className="font-semibold">{(fund.riskScore * 100).toFixed(0)}%</span>
          </p>
        </div>
      );
    }
    return null;
  };

  const PieTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="glass-card p-3 border border-border">
          <p className="font-semibold text-foreground">{data.segment} Risk</p>
          <p className="text-sm text-muted-foreground">
            {data.count} funds ({((data.count / funds.length) * 100).toFixed(0)}%)
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="glass-card p-6 mb-6 animate-fade-in" style={{ animationDelay: '0.2s' }}>
      <h2 className="text-lg font-semibold text-foreground mb-4">Risk Profile Analysis</h2>
      
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* Bar Chart - 60% */}
        <div className="lg:col-span-3">
          <h3 className="text-sm font-medium text-muted-foreground mb-3">Funds by Risk Score</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart 
                data={sortedFunds.slice(0, 12)} 
                layout="vertical"
                margin={{ top: 5, right: 30, left: 40, bottom: 5 }}
              >
                <XAxis 
                  type="number" 
                  domain={[0, 1]} 
                  tickFormatter={(v) => `${(v * 100).toFixed(0)}%`}
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: 'hsl(215, 20%, 55%)', fontSize: 12 }}
                />
                <YAxis 
                  type="category" 
                  dataKey="code" 
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: 'hsl(210, 40%, 98%)', fontSize: 12 }}
                  width={50}
                />
                <Tooltip content={<CustomTooltip />} cursor={{ fill: 'hsl(217, 33%, 20%, 0.3)' }} />
                <Bar 
                  dataKey="riskScore" 
                  radius={[0, 4, 4, 0]}
                  onClick={(data) => onSelectFund(data.code)}
                  style={{ cursor: 'pointer' }}
                >
                  {sortedFunds.slice(0, 12).map((fund, index) => (
                    <Cell 
                      key={fund.id}
                      fill={getRiskColor(fund.riskScore)}
                      opacity={selectedFund === fund.code ? 1 : selectedFund ? 0.4 : 0.85}
                      stroke={selectedFund === fund.code ? 'hsl(172, 66%, 50%)' : 'transparent'}
                      strokeWidth={2}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Pie Chart - 40% */}
        <div className="lg:col-span-2">
          <h3 className="text-sm font-medium text-muted-foreground mb-3">Risk Distribution</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={riskDistribution}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={4}
                  dataKey="count"
                  nameKey="segment"
                >
                  {riskDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} stroke="transparent" />
                  ))}
                </Pie>
                <Tooltip content={<PieTooltip />} />
                <Legend
                  verticalAlign="bottom"
                  height={36}
                  formatter={(value: string, entry: any) => (
                    <span className="text-sm text-foreground">
                      {value} ({((entry.payload.count / funds.length) * 100).toFixed(0)}%)
                    </span>
                  )}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
