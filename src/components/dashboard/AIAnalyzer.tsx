// AI Analyzer Dialog Component
// Provides expert-level AI analysis for each module using Gemini API

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Sparkles, Loader2, RefreshCw } from 'lucide-react';
import { useMutation } from '@tanstack/react-query';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

interface AIAnalyzerProps {
    module: 'risk_profile' | 'correlation' | 'portfolio';
    buttonText?: string;
    buttonVariant?: 'default' | 'outline' | 'ghost';
}

const MODULE_TITLES: Record<string, string> = {
    risk_profile: 'Risk Profili AI Analizi',
    correlation: 'Korelasyon AI Analizi',
    portfolio: 'Portföy AI Analizi',
};

const MODULE_ICONS: Record<string, string> = {
    risk_profile: '📊',
    correlation: '🔗',
    portfolio: '💼',
};

export const AIAnalyzer = ({
    module,
    buttonText = 'AI Analizi',
    buttonVariant = 'outline',
}: AIAnalyzerProps) => {
    const [isOpen, setIsOpen] = useState(false);
    const [analysis, setAnalysis] = useState<string | null>(null);

    const analysisMutation = useMutation({
        mutationFn: async () => {
            const response = await fetch(`${API_BASE_URL}/api/ai-analyze/${module}`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
            });
            if (!response.ok) {
                throw new Error('AI analizi başarısız oldu');
            }
            return response.json();
        },
        onSuccess: (data) => {
            setAnalysis(data.analysis);
        },
    });

    const handleOpen = (open: boolean) => {
        setIsOpen(open);
        if (open && !analysis) {
            analysisMutation.mutate();
        }
    };

    const handleRefresh = () => {
        setAnalysis(null);
        analysisMutation.mutate();
    };

    return (
        <Dialog open={isOpen} onOpenChange={handleOpen}>
            <DialogTrigger asChild>
                <Button variant={buttonVariant} size="sm" className="gap-2">
                    <Sparkles className="h-4 w-4" />
                    {buttonText}
                </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl max-h-[80vh]">
                <DialogHeader>
                    <DialogTitle className="flex items-center gap-2">
                        <span>{MODULE_ICONS[module]}</span>
                        {MODULE_TITLES[module]}
                        <div className="ml-auto">
                            <Button
                                variant="ghost"
                                size="sm"
                                onClick={handleRefresh}
                                disabled={analysisMutation.isPending}
                            >
                                <RefreshCw className={`h-4 w-4 ${analysisMutation.isPending ? 'animate-spin' : ''}`} />
                            </Button>
                        </div>
                    </DialogTitle>
                    <DialogDescription>
                        Gemini AI tarafından üretilen uzman analizi
                    </DialogDescription>
                </DialogHeader>

                <ScrollArea className="h-[50vh] pr-4">
                    {analysisMutation.isPending ? (
                        <div className="flex flex-col items-center justify-center h-full gap-4 py-12">
                            <Loader2 className="h-8 w-8 animate-spin text-primary" />
                            <p className="text-muted-foreground">AI analiz yapıyor...</p>
                        </div>
                    ) : analysisMutation.isError ? (
                        <div className="flex flex-col items-center justify-center h-full gap-4 py-12">
                            <p className="text-destructive">Analiz sırasında bir hata oluştu</p>
                            <Button variant="outline" onClick={handleRefresh}>
                                Tekrar Dene
                            </Button>
                        </div>
                    ) : analysis ? (
                        <div className="prose prose-sm dark:prose-invert max-w-none">
                            <div className="whitespace-pre-wrap text-sm leading-relaxed">
                                {analysis}
                            </div>
                        </div>
                    ) : null}
                </ScrollArea>

                <div className="flex items-center gap-2 pt-4 border-t text-xs text-muted-foreground">
                    <Sparkles className="h-3 w-3" />
                    <span>Bu analiz Google Gemini AI tarafından üretilmiştir. Yatırım tavsiyesi değildir.</span>
                </div>
            </DialogContent>
        </Dialog>
    );
};
