// Module Information Card Component
// Provides clear Turkish explanations for non-technical users

import { Card, CardContent } from '@/components/ui/card';
import { Info, HelpCircle, BarChart3, AlertTriangle } from 'lucide-react';
import {
    Tooltip,
    TooltipContent,
    TooltipTrigger,
} from '@/components/ui/tooltip';

interface ModuleInfoProps {
    title: string;
    description: string;
    whyImportant: string;
    howToRead: string;
    disclaimer?: string;
}

export const ModuleInfo = ({
    title,
    description,
    whyImportant,
    howToRead,
    disclaimer,
}: ModuleInfoProps) => {
    return (
        <Card className="bg-card/50 border-border/50 mb-4">
            <CardContent className="p-4">
                <div className="flex items-start gap-3">
                    <div className="p-2 rounded-lg bg-primary/10">
                        <Info className="h-5 w-5 text-primary" />
                    </div>

                    <div className="flex-1 space-y-2">
                        <div className="flex items-center gap-2">
                            <h3 className="font-semibold text-foreground">{title}</h3>
                            <Tooltip>
                                <TooltipTrigger>
                                    <HelpCircle className="h-4 w-4 text-muted-foreground" />
                                </TooltipTrigger>
                                <TooltipContent className="max-w-sm">
                                    <p className="text-sm">{howToRead}</p>
                                </TooltipContent>
                            </Tooltip>
                        </div>

                        <p className="text-sm text-muted-foreground">{description}</p>

                        <div className="flex items-start gap-2 pt-2">
                            <BarChart3 className="h-4 w-4 text-primary mt-0.5" />
                            <p className="text-xs text-muted-foreground">
                                <span className="font-medium text-foreground">Neden Önemli? </span>
                                {whyImportant}
                            </p>
                        </div>

                        {disclaimer && (
                            <div className="flex items-start gap-2 pt-2 p-2 rounded bg-yellow-500/10 border border-yellow-500/30">
                                <AlertTriangle className="h-4 w-4 text-yellow-500 mt-0.5 shrink-0" />
                                <p className="text-xs text-yellow-600 dark:text-yellow-400">{disclaimer}</p>
                            </div>
                        )}
                    </div>
                </div>
            </CardContent>
        </Card>
    );
};

// Pre-defined module info in Turkish
export const MODULE_INFO = {
    risk_profile: {
        title: "Risk Profili Analizi",
        description: "Her fonu 17+ risk özelliğiyle analiz eder ve otomatik olarak Düşük/Orta/Yüksek risk kategorilerine ayırır.",
        whyImportant: "Yatırımcı profilinize uygun fonları hızlıca belirlemenize yardımcı olur. Risk toleransınıza göre filtreleme yapabilirsiniz.",
        howToRead: "Yeşil = Düşük Risk (daha az dalgalanma), Sarı = Orta Risk, Kırmızı = Yüksek Risk. Anomali işareti olan fonlar dikkatle incelenmelidir.",
    },
    correlation: {
        title: "Korelasyon ve Çeşitlendirme Haritası",
        description: "Fonlar arasındaki gizli ilişkileri ortaya çıkarır ve gerçek çeşitlendirme fırsatlarını gösterir.",
        whyImportant: "Portföyünüzün gerçekten çeşitlendirilmiş olup olmadığını anlamanızı sağlar. Yüksek korelasyonlu fonlar aynı yönde hareket eder.",
        howToRead: "Korelasyon 1'e yakın = Benzer hareket. 0'a yakın = Bağımsız hareket. Scatter plot'ta yakın noktalar benzer fonları gösterir.",
    },
    portfolio: {
        title: "Portföy Simülasyonu",
        description: "Seçilen risk segmentindeki fonlarla örnek bir portföy oluşturur ve geçmiş performansını simüle eder.",
        whyImportant: "Yatırım kararlarınız için tarihsel referans sağlar. Farklı risk seviyelerinin geçmiş performansını karşılaştırabilirsiniz.",
        howToRead: "Sharpe Ratio > 1 iyi, Max Drawdown düşük olmalı. Grafik portföy değerinin zaman içinde değişimini gösterir.",
        disclaimer: "⚠️ Bu simülasyon YATIRIM TAVSİYESİ DEĞİLDİR. Geçmiş performans gelecek sonuçları garanti etmez.",
    },
};
