import { useState, useEffect } from 'react';
import { Calendar, Settings, TrendingUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Calendar as CalendarComponent } from '@/components/ui/calendar';
import { format } from 'date-fns';
import { useDataRange } from '@/hooks/useAnalysis';

interface HeaderProps {
  onRunAnalysis: () => void;
  isLoading: boolean;
}

export function Header({ onRunAnalysis, isLoading }: HeaderProps) {
  const { data: dateRange } = useDataRange();

  const [fromDate, setFromDate] = useState<Date>(new Date());
  const [toDate, setToDate] = useState<Date>(new Date());

  // Update calendar when API returns data range
  useEffect(() => {
    if (dateRange?.minDate && dateRange?.maxDate) {
      setFromDate(new Date(dateRange.minDate));
      setToDate(new Date(dateRange.maxDate));
    }
  }, [dateRange]);

  const minDate = dateRange?.minDate ? new Date(dateRange.minDate) : undefined;
  const maxDate = dateRange?.maxDate ? new Date(dateRange.maxDate) : undefined;

  return (
    <header className="glass-card px-6 py-4 mb-6 animate-fade-in">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        {/* Logo and Title */}
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center shadow-lg">
            <TrendingUp className="w-6 h-6 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-xl lg:text-2xl font-bold text-foreground">
              TEFAS Fund Risk Analysis
            </h1>
            <p className="text-sm text-muted-foreground">
              KuveytTürk Portföy - Deep Learning Project
            </p>
          </div>
        </div>

        {/* Date Range and Actions */}
        <div className="flex flex-wrap items-center gap-3">
          {/* From Date */}
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">From:</span>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className="w-[140px] justify-start text-left font-normal bg-secondary/50 border-border hover:bg-secondary"
                >
                  <Calendar className="mr-2 h-4 w-4 text-muted-foreground" />
                  {format(fromDate, 'MMM dd, yyyy')}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0 bg-popover border-border" align="start">
                <CalendarComponent
                  mode="single"
                  selected={fromDate}
                  onSelect={(date) => date && setFromDate(date)}
                  disabled={(date) =>
                    (minDate ? date < minDate : false) ||
                    (maxDate ? date > maxDate : false) ||
                    date > toDate // Can't be after toDate
                  }
                  defaultMonth={fromDate}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
          </div>

          {/* To Date */}
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">To:</span>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className="w-[140px] justify-start text-left font-normal bg-secondary/50 border-border hover:bg-secondary"
                >
                  <Calendar className="mr-2 h-4 w-4 text-muted-foreground" />
                  {format(toDate, 'MMM dd, yyyy')}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0 bg-popover border-border" align="start">
                <CalendarComponent
                  mode="single"
                  selected={toDate}
                  onSelect={(date) => date && setToDate(date)}
                  disabled={(date) =>
                    (minDate ? date < minDate : false) ||
                    (maxDate ? date > maxDate : false) ||
                    date < fromDate // Can't be before fromDate
                  }
                  defaultMonth={toDate}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
          </div>

          {/* Run Analysis Button */}
          <Button
            onClick={onRunAnalysis}
            disabled={isLoading}
            className="btn-primary-gradient px-6"
          >
            {isLoading ? (
              <span className="flex items-center gap-2">
                <div className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                Running...
              </span>
            ) : (
              'Run Analysis'
            )}
          </Button>

          {/* Settings */}
          <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground hover:bg-secondary">
            <Settings className="w-5 h-5" />
          </Button>
        </div>
      </div>
    </header>
  );
}
