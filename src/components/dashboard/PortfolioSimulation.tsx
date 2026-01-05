import { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, Area, AreaChart } from 'recharts';
import { AlertTriangle, TrendingUp, TrendingDown, Percent, Target } from 'lucide-react';
import { Fund, portfolioHistory, portfolioMetrics } from '@/data/mockData';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

interface PortfolioSimulationProps {
  funds: Fund[];
  riskFilter: 'All' | 'Low' | 'Medium' | 'High';
  onRiskFilterChange: (filter: 'All' | 'Low' | 'Medium' | 'High') => void;
}

export function PortfolioSimulation({ funds, riskFilter, onRiskFilterChange }: PortfolioSimulationProps) {
  const filteredFunds = riskFilter === 'All' 
    ? funds.slice(0, 6) 
    : funds.filter(f => f.riskSegment === riskFilter).slice(0, 6);
  
  const weight = (100 / filteredFunds.length).toFixed(2);

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="glass-card p-3 border border-border">
          <p className="text-sm text-muted-foreground">{label}</p>
          <p className="text-lg font-semibold text-primary">
            ₺{payload[0].value.toLocaleString('tr-TR')}
          </p>
        </div>
      );
    }
    return null;
  };

  const metrics = [
    { label: 'Total Return', value: `+${portfolioMetrics.totalReturn}%`, icon: TrendingUp, positive: true },
    { label: 'Annualized', value: `+${portfolioMetrics.annualizedReturn}%`, icon: Percent, positive: true },
    { label: 'Sharpe Ratio', value: portfolioMetrics.sharpeRatio.toFixed(2), icon: Target, positive: true },
    { label: 'Max Drawdown', value: `${portfolioMetrics.maxDrawdown}%`, icon: TrendingDown, positive: false },
    { label: 'Win Rate', value: `${portfolioMetrics.winRate}%`, icon: Target, positive: true },
  ];

  return (
    <div className="glass-card p-6 mb-6 animate-fade-in" style={{ animationDelay: '0.4s' }}>
      <h2 className="text-lg font-semibold text-foreground mb-4">Portfolio Simulation</h2>
      
      {/* Disclaimer Banner */}
      <div className="flex items-center gap-3 bg-risk-high/10 border border-risk-high/30 rounded-lg px-4 py-3 mb-6">
        <AlertTriangle className="w-5 h-5 text-risk-high flex-shrink-0" />
        <p className="text-sm text-risk-high font-medium">
          ⚠️ NOT INVESTMENT ADVICE - Educational Simulation Only
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* Selected Portfolio - 40% */}
        <div className="lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-muted-foreground">Selected Portfolio</h3>
            <Select 
              value={riskFilter} 
              onValueChange={(v) => onRiskFilterChange(v as 'All' | 'Low' | 'Medium' | 'High')}
            >
              <SelectTrigger className="w-[120px] h-8 bg-secondary/50 border-border">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-popover border-border">
                <SelectItem value="All">All Segments</SelectItem>
                <SelectItem value="Low">Low Risk</SelectItem>
                <SelectItem value="Medium">Medium Risk</SelectItem>
                <SelectItem value="High">High Risk</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <div className="space-y-2 max-h-[220px] overflow-y-auto scrollbar-thin pr-2">
            {filteredFunds.map((fund) => (
              <div 
                key={fund.id}
                className="flex items-center justify-between p-3 rounded-lg bg-secondary/30 hover:bg-secondary/50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <span className="font-semibold text-foreground">{fund.code}</span>
                  <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                    fund.riskSegment === 'Low' ? 'risk-badge-low' :
                    fund.riskSegment === 'Medium' ? 'risk-badge-medium' : 'risk-badge-high'
                  }`}>
                    {fund.riskSegment}
                  </span>
                </div>
                <span className="text-sm text-muted-foreground font-medium">{weight}%</span>
              </div>
            ))}
          </div>
          
          <div className="mt-4 p-3 rounded-lg bg-primary/10 border border-primary/20">
            <p className="text-sm text-muted-foreground">Starting Value</p>
            <p className="text-xl font-bold text-primary">₺100,000</p>
          </div>
        </div>

        {/* Chart and Metrics - 60% */}
        <div className="lg:col-span-3">
          <h3 className="text-sm font-medium text-muted-foreground mb-3">Portfolio Value Over Time</h3>
          <div className="h-[200px] mb-4">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={portfolioHistory} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="portfolioGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(172, 66%, 50%)" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="hsl(172, 66%, 50%)" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis 
                  dataKey="date" 
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: 'hsl(215, 20%, 55%)', fontSize: 10 }}
                  tickFormatter={(v) => v.slice(5, 10)}
                />
                <YAxis 
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: 'hsl(215, 20%, 55%)', fontSize: 10 }}
                  tickFormatter={(v) => `₺${(v / 1000).toFixed(0)}K`}
                  domain={['dataMin - 5000', 'dataMax + 5000']}
                />
                <Tooltip content={<CustomTooltip />} />
                <Area 
                  type="monotone" 
                  dataKey="value" 
                  stroke="hsl(172, 66%, 50%)" 
                  strokeWidth={2}
                  fill="url(#portfolioGradient)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Performance Metrics Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
            {metrics.map((metric) => (
              <div 
                key={metric.label}
                className="p-3 rounded-lg bg-secondary/30 text-center"
              >
                <metric.icon className={`w-4 h-4 mx-auto mb-1 ${
                  metric.positive ? 'text-risk-low' : 'text-risk-high'
                }`} />
                <p className={`text-lg font-bold ${
                  metric.positive ? 'text-risk-low' : 'text-risk-high'
                }`}>
                  {metric.value}
                </p>
                <p className="text-[10px] text-muted-foreground">{metric.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
