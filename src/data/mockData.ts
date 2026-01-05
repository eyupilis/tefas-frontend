// Mock data for TEFAS Fund Risk Analysis Dashboard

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

export const funds: Fund[] = [
  { id: '1', code: 'TYH', name: 'Türkiye Yüksek Performans Hisse Senedi Fonu', riskScore: 0.85, riskSegment: 'High', volatility: 28.5, maxDrawdown: -18.2, sharpeRatio: 1.2, hasAnomaly: false, cluster: 1, embeddingX: 3.2, embeddingY: 2.1 },
  { id: '2', code: 'KTB', name: 'Kuveyt Türk Katılım Bankası Fonu', riskScore: 0.32, riskSegment: 'Low', volatility: 8.3, maxDrawdown: -4.1, sharpeRatio: 2.1, hasAnomaly: false, cluster: 2, embeddingX: -2.1, embeddingY: -1.5 },
  { id: '3', code: 'GAR', name: 'Garanti Portföy Dengeli Fonu', riskScore: 0.55, riskSegment: 'Medium', volatility: 15.2, maxDrawdown: -9.8, sharpeRatio: 1.5, hasAnomaly: false, cluster: 3, embeddingX: 0.5, embeddingY: 1.8 },
  { id: '4', code: 'YKF', name: 'Yapı Kredi Portföy Fon Sepeti', riskScore: 0.72, riskSegment: 'High', volatility: 22.1, maxDrawdown: -15.3, sharpeRatio: 0.9, hasAnomaly: true, cluster: 1, embeddingX: 2.8, embeddingY: 3.2 },
  { id: '5', code: 'ISB', name: 'İş Bankası Para Piyasası Fonu', riskScore: 0.18, riskSegment: 'Low', volatility: 4.2, maxDrawdown: -1.5, sharpeRatio: 2.8, hasAnomaly: false, cluster: 2, embeddingX: -3.1, embeddingY: -2.8 },
  { id: '6', code: 'AKD', name: 'Ak Portföy Dinamik Fonu', riskScore: 0.65, riskSegment: 'Medium', volatility: 18.7, maxDrawdown: -12.1, sharpeRatio: 1.3, hasAnomaly: false, cluster: 3, embeddingX: 1.2, embeddingY: 0.3 },
  { id: '7', code: 'HLK', name: 'Halk Portföy Değişken Fonu', riskScore: 0.48, riskSegment: 'Medium', volatility: 13.5, maxDrawdown: -8.2, sharpeRatio: 1.6, hasAnomaly: false, cluster: 4, embeddingX: -0.8, embeddingY: 2.5 },
  { id: '8', code: 'ZIR', name: 'Ziraat Portföy Hisse Fonu', riskScore: 0.78, riskSegment: 'High', volatility: 25.3, maxDrawdown: -16.8, sharpeRatio: 1.0, hasAnomaly: false, cluster: 1, embeddingX: 3.5, embeddingY: 1.5 },
  { id: '9', code: 'VKF', name: 'Vakıf Portföy Katılım Fonu', riskScore: 0.25, riskSegment: 'Low', volatility: 6.8, maxDrawdown: -2.9, sharpeRatio: 2.4, hasAnomaly: false, cluster: 2, embeddingX: -2.5, embeddingY: -0.8 },
  { id: '10', code: 'FNB', name: 'Finans Portföy Borçlanma Fonu', riskScore: 0.15, riskSegment: 'Low', volatility: 3.5, maxDrawdown: -1.2, sharpeRatio: 3.1, hasAnomaly: false, cluster: 5, embeddingX: -4.0, embeddingY: 0.2 },
  { id: '11', code: 'DEN', name: 'Deniz Portföy Esnek Fonu', riskScore: 0.58, riskSegment: 'Medium', volatility: 16.4, maxDrawdown: -10.5, sharpeRatio: 1.4, hasAnomaly: true, cluster: 3, embeddingX: 0.9, embeddingY: -0.5 },
  { id: '12', code: 'TEB', name: 'TEB Portföy Karma Fonu', riskScore: 0.42, riskSegment: 'Medium', volatility: 11.8, maxDrawdown: -7.1, sharpeRatio: 1.7, hasAnomaly: false, cluster: 4, embeddingX: -0.3, embeddingY: 1.2 },
  { id: '13', code: 'QNB', name: 'QNB Finans Portföy Altın Fonu', riskScore: 0.52, riskSegment: 'Medium', volatility: 14.6, maxDrawdown: -9.2, sharpeRatio: 1.55, hasAnomaly: false, cluster: 4, embeddingX: 0.2, embeddingY: -1.8 },
  { id: '14', code: 'ICB', name: 'ICBC Turkey Portföy Fonu', riskScore: 0.68, riskSegment: 'High', volatility: 19.8, maxDrawdown: -13.5, sharpeRatio: 1.15, hasAnomaly: false, cluster: 1, embeddingX: 2.1, embeddingY: 2.8 },
  { id: '15', code: 'ODE', name: 'Odeabank Portföy Fonu', riskScore: 0.35, riskSegment: 'Low', volatility: 9.2, maxDrawdown: -4.8, sharpeRatio: 2.0, hasAnomaly: false, cluster: 2, embeddingX: -1.8, embeddingY: -1.2 },
  { id: '16', code: 'BUR', name: 'Burgan Portföy Para Piyasası', riskScore: 0.12, riskSegment: 'Low', volatility: 2.8, maxDrawdown: -0.8, sharpeRatio: 3.5, hasAnomaly: false, cluster: 5, embeddingX: -4.2, embeddingY: -0.5 },
  { id: '17', code: 'SBK', name: 'Şekerbank Portföy Değişken', riskScore: 0.62, riskSegment: 'Medium', volatility: 17.5, maxDrawdown: -11.2, sharpeRatio: 1.35, hasAnomaly: true, cluster: 3, embeddingX: 1.5, embeddingY: 0.8 },
  { id: '18', code: 'ALT', name: 'Alternatif Portföy Hisse Fonu', riskScore: 0.88, riskSegment: 'High', volatility: 30.2, maxDrawdown: -20.1, sharpeRatio: 0.85, hasAnomaly: false, cluster: 1, embeddingX: 4.0, embeddingY: 2.5 },
  { id: '19', code: 'AZM', name: 'Azimut Portföy Karma Fonu', riskScore: 0.45, riskSegment: 'Medium', volatility: 12.5, maxDrawdown: -7.8, sharpeRatio: 1.65, hasAnomaly: false, cluster: 4, embeddingX: -0.5, embeddingY: 0.5 },
  { id: '20', code: 'ING', name: 'ING Portföy Borçlanma Fonu', riskScore: 0.22, riskSegment: 'Low', volatility: 5.5, maxDrawdown: -2.2, sharpeRatio: 2.6, hasAnomaly: false, cluster: 5, embeddingX: -3.5, embeddingY: 0.8 },
];

export const portfolioHistory = [
  { date: '2024-01-01', value: 100000 },
  { date: '2024-01-15', value: 102500 },
  { date: '2024-02-01', value: 101800 },
  { date: '2024-02-15', value: 105200 },
  { date: '2024-03-01', value: 108500 },
  { date: '2024-03-15', value: 106200 },
  { date: '2024-04-01', value: 110500 },
  { date: '2024-04-15', value: 112800 },
  { date: '2024-05-01', value: 109500 },
  { date: '2024-05-15', value: 115200 },
  { date: '2024-06-01', value: 118500 },
  { date: '2024-06-15', value: 116800 },
  { date: '2024-07-01', value: 121500 },
  { date: '2024-07-15', value: 125200 },
  { date: '2024-08-01', value: 122800 },
  { date: '2024-08-15', value: 128500 },
  { date: '2024-09-01', value: 132100 },
  { date: '2024-09-15', value: 129800 },
  { date: '2024-10-01', value: 135500 },
  { date: '2024-10-15', value: 138200 },
  { date: '2024-11-01', value: 142500 },
  { date: '2024-11-15', value: 139800 },
  { date: '2024-12-01', value: 145200 },
];

export const correlationMatrix: { fundA: string; fundB: string; correlation: number }[] = [];

// Generate correlation matrix for first 8 funds
const sampleFunds = funds.slice(0, 8);
for (let i = 0; i < sampleFunds.length; i++) {
  for (let j = 0; j < sampleFunds.length; j++) {
    let correlation: number;
    if (i === j) {
      correlation = 1;
    } else {
      // Generate realistic correlations based on clusters
      const samCluster = sampleFunds[i].cluster === sampleFunds[j].cluster;
      correlation = samCluster 
        ? 0.5 + Math.random() * 0.4 
        : -0.3 + Math.random() * 0.6;
      correlation = Math.round(correlation * 100) / 100;
    }
    correlationMatrix.push({
      fundA: sampleFunds[i].code,
      fundB: sampleFunds[j].code,
      correlation,
    });
  }
}

export const riskDistribution = [
  { segment: 'Low', count: funds.filter(f => f.riskSegment === 'Low').length, color: 'hsl(160, 84%, 39%)' },
  { segment: 'Medium', count: funds.filter(f => f.riskSegment === 'Medium').length, color: 'hsl(38, 92%, 50%)' },
  { segment: 'High', count: funds.filter(f => f.riskSegment === 'High').length, color: 'hsl(0, 84%, 60%)' },
];

export const portfolioMetrics = {
  totalReturn: 45.2,
  annualizedReturn: 52.8,
  sharpeRatio: 1.85,
  maxDrawdown: -8.5,
  winRate: 68.2,
};
