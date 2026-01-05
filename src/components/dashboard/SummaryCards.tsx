import { BarChart3, AlertTriangle, Calendar, PieChart } from 'lucide-react';
import { Fund } from '@/data/mockData';

interface SummaryCardsProps {
  funds: Fund[];
  dateRange: string;
}

export function SummaryCards({ funds, dateRange }: SummaryCardsProps) {
  const lowRiskCount = funds.filter(f => f.riskSegment === 'Low').length;
  const mediumRiskCount = funds.filter(f => f.riskSegment === 'Medium').length;
  const highRiskCount = funds.filter(f => f.riskSegment === 'High').length;
  const anomalyCount = funds.filter(f => f.hasAnomaly).length;

  const cards = [
    {
      title: 'Total Funds',
      value: funds.length.toString(),
      icon: BarChart3,
      delay: '0s',
    },
    {
      title: 'Risk Segments',
      value: 'segments',
      icon: PieChart,
      delay: '0.1s',
      segments: { low: lowRiskCount, medium: mediumRiskCount, high: highRiskCount },
    },
    {
      title: 'Anomalies Detected',
      value: anomalyCount.toString(),
      icon: AlertTriangle,
      delay: '0.2s',
      isWarning: anomalyCount > 0,
    },
    {
      title: 'Analysis Period',
      value: dateRange,
      icon: Calendar,
      delay: '0.3s',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      {cards.map((card, index) => (
        <div
          key={card.title}
          className="glass-card-hover p-5 animate-fade-in"
          style={{ animationDelay: card.delay }}
        >
          <div className="flex items-start justify-between mb-3">
            <span className="text-sm font-medium text-muted-foreground">{card.title}</span>
            <div className={`p-2 rounded-lg ${card.isWarning ? 'bg-risk-high/10' : 'bg-primary/10'}`}>
              <card.icon className={`w-5 h-5 ${card.isWarning ? 'text-risk-high' : 'text-primary'}`} />
            </div>
          </div>
          
          {card.segments ? (
            <div className="flex gap-2">
              <span className="risk-badge-low px-3 py-1.5 rounded-full text-sm font-semibold">
                {card.segments.low} Low
              </span>
              <span className="risk-badge-medium px-3 py-1.5 rounded-full text-sm font-semibold">
                {card.segments.medium} Med
              </span>
              <span className="risk-badge-high px-3 py-1.5 rounded-full text-sm font-semibold">
                {card.segments.high} High
              </span>
            </div>
          ) : (
            <p className={`text-2xl font-bold ${card.isWarning ? 'text-risk-high' : 'text-foreground'}`}>
              {card.value}
            </p>
          )}
        </div>
      ))}
    </div>
  );
}
