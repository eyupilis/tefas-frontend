import { useState, useMemo } from 'react';
import { Search, ChevronUp, ChevronDown, AlertCircle, CheckCircle } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Fund } from '@/data/mockData';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';

interface FundTableProps {
  funds: Fund[];
  selectedFund: string | null;
  onSelectFund: (code: string) => void;
}

type SortField = 'code' | 'riskSegment' | 'volatility' | 'maxDrawdown' | 'sharpeRatio';
type SortDirection = 'asc' | 'desc';

export function FundTable({ funds, selectedFund, onSelectFund }: FundTableProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortField, setSortField] = useState<SortField>('code');
  const [sortDirection, setSortDirection] = useState<SortDirection>('asc');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  const filteredAndSortedFunds = useMemo(() => {
    let result = [...funds];
    
    // Filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        f => f.code.toLowerCase().includes(query) || f.name.toLowerCase().includes(query)
      );
    }
    
    // Sort
    result.sort((a, b) => {
      let comparison = 0;
      switch (sortField) {
        case 'code':
          comparison = a.code.localeCompare(b.code);
          break;
        case 'riskSegment':
          const riskOrder = { 'Low': 0, 'Medium': 1, 'High': 2 };
          comparison = riskOrder[a.riskSegment] - riskOrder[b.riskSegment];
          break;
        case 'volatility':
          comparison = a.volatility - b.volatility;
          break;
        case 'maxDrawdown':
          comparison = a.maxDrawdown - b.maxDrawdown;
          break;
        case 'sharpeRatio':
          comparison = a.sharpeRatio - b.sharpeRatio;
          break;
      }
      return sortDirection === 'asc' ? comparison : -comparison;
    });
    
    return result;
  }, [funds, searchQuery, sortField, sortDirection]);

  const totalPages = Math.ceil(filteredAndSortedFunds.length / itemsPerPage);
  const paginatedFunds = filteredAndSortedFunds.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const SortIcon = ({ field }: { field: SortField }) => {
    if (sortField !== field) return null;
    return sortDirection === 'asc' ? (
      <ChevronUp className="w-4 h-4 inline ml-1" />
    ) : (
      <ChevronDown className="w-4 h-4 inline ml-1" />
    );
  };

  return (
    <div className="glass-card p-6 mb-6 animate-fade-in" style={{ animationDelay: '0.5s' }}>
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-4">
        <h2 className="text-lg font-semibold text-foreground">Fund Details</h2>
        
        <div className="relative w-full sm:w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search funds..."
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setCurrentPage(1);
            }}
            className="pl-9 bg-secondary/50 border-border"
          />
        </div>
      </div>

      <div className="overflow-x-auto scrollbar-thin">
        <Table>
          <TableHeader>
            <TableRow className="border-border hover:bg-transparent">
              <TableHead 
                className="cursor-pointer hover:text-foreground transition-colors"
                onClick={() => handleSort('code')}
              >
                Fund Code <SortIcon field="code" />
              </TableHead>
              <TableHead>Fund Name</TableHead>
              <TableHead 
                className="cursor-pointer hover:text-foreground transition-colors"
                onClick={() => handleSort('riskSegment')}
              >
                Risk Segment <SortIcon field="riskSegment" />
              </TableHead>
              <TableHead 
                className="cursor-pointer hover:text-foreground transition-colors text-right"
                onClick={() => handleSort('volatility')}
              >
                Volatility % <SortIcon field="volatility" />
              </TableHead>
              <TableHead 
                className="cursor-pointer hover:text-foreground transition-colors text-right"
                onClick={() => handleSort('maxDrawdown')}
              >
                Max Drawdown % <SortIcon field="maxDrawdown" />
              </TableHead>
              <TableHead 
                className="cursor-pointer hover:text-foreground transition-colors text-right"
                onClick={() => handleSort('sharpeRatio')}
              >
                Sharpe Ratio <SortIcon field="sharpeRatio" />
              </TableHead>
              <TableHead className="text-center">Anomaly</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {paginatedFunds.map((fund) => (
              <TableRow 
                key={fund.id}
                className={`border-border cursor-pointer transition-colors ${
                  selectedFund === fund.code 
                    ? 'bg-primary/10 hover:bg-primary/15' 
                    : 'hover:bg-secondary/50'
                }`}
                onClick={() => onSelectFund(fund.code)}
              >
                <TableCell className="font-semibold text-foreground">{fund.code}</TableCell>
                <TableCell className="text-muted-foreground max-w-[200px] truncate">
                  {fund.name}
                </TableCell>
                <TableCell>
                  <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                    fund.riskSegment === 'Low' ? 'risk-badge-low' :
                    fund.riskSegment === 'Medium' ? 'risk-badge-medium' : 'risk-badge-high'
                  }`}>
                    {fund.riskSegment}
                  </span>
                </TableCell>
                <TableCell className="text-right text-muted-foreground">
                  {fund.volatility.toFixed(1)}%
                </TableCell>
                <TableCell className="text-right text-risk-high">
                  {fund.maxDrawdown.toFixed(1)}%
                </TableCell>
                <TableCell className="text-right text-foreground">
                  {fund.sharpeRatio.toFixed(2)}
                </TableCell>
                <TableCell className="text-center">
                  {fund.hasAnomaly ? (
                    <AlertCircle className="w-5 h-5 text-risk-high mx-auto" />
                  ) : (
                    <CheckCircle className="w-5 h-5 text-risk-low mx-auto" />
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
        <p className="text-sm text-muted-foreground">
          Showing {(currentPage - 1) * itemsPerPage + 1} to{' '}
          {Math.min(currentPage * itemsPerPage, filteredAndSortedFunds.length)} of{' '}
          {filteredAndSortedFunds.length} funds
        </p>
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
            disabled={currentPage === 1}
            className="bg-secondary/50 border-border hover:bg-secondary"
          >
            Previous
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
            disabled={currentPage === totalPages}
            className="bg-secondary/50 border-border hover:bg-secondary"
          >
            Next
          </Button>
        </div>
      </div>
    </div>
  );
}
