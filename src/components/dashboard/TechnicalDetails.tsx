// Technical Details Accordion Component
// Expandable section explaining the technical architecture and methodology

import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from '@/components/ui/accordion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Code, Brain, Layers, BookOpen } from 'lucide-react';

export const TechnicalDetails = () => {
    return (
        <Card className="mt-8 border-dashed">
            <CardHeader className="pb-2">
                <CardTitle className="flex items-center gap-2 text-lg">
                    <Code className="h-5 w-5" />
                    Teknik Detaylar
                </CardTitle>
                <p className="text-sm text-muted-foreground">
                    Sistem mimarisi ve kullanılan metodolojiler hakkında teknik bilgi
                </p>
            </CardHeader>
            <CardContent>
                <Accordion type="single" collapsible className="w-full">
                    <AccordionItem value="architecture">
                        <AccordionTrigger className="text-sm">
                            <div className="flex items-center gap-2">
                                <Layers className="h-4 w-4" />
                                Sistem Mimarisi
                            </div>
                        </AccordionTrigger>
                        <AccordionContent>
                            <div className="text-sm space-y-3 text-muted-foreground">
                                <pre className="bg-muted p-4 rounded-lg overflow-x-auto text-xs">
                                    {`┌─────────────────────────────────────────────────────┐
│              TEFAS Fund Analysis                     │
├─────────────────────────────────────────────────────┤
│  Frontend                                            │
│  ├── React + TypeScript                              │
│  ├── shadcn/ui Components                            │
│  └── Recharts Visualizations                         │
├─────────────────────────────────────────────────────┤
│  Backend (FastAPI)                                   │
│  ├── REST API Endpoints                              │
│  ├── Gemini AI Integration                           │
│  └── Analysis Pipeline                               │
├─────────────────────────────────────────────────────┤
│  Deep Learning Modules                               │
│  ├── Risk Autoencoder (Anomali Tespiti)              │
│  ├── Embedding Autoencoder (2D Görselleştirme)       │
│  └── Risk-Return Scorer (Yardımcı ANN)               │
├─────────────────────────────────────────────────────┤
│  Veri Kaynakları                                     │
│  ├── TEFAS API (borsapy)                             │
│  └── TCMB TÜFE Verileri                              │
└─────────────────────────────────────────────────────┘`}
                                </pre>
                            </div>
                        </AccordionContent>
                    </AccordionItem>

                    <AccordionItem value="autoencoder">
                        <AccordionTrigger className="text-sm">
                            <div className="flex items-center gap-2">
                                <Brain className="h-4 w-4" />
                                Autoencoder Nedir?
                            </div>
                        </AccordionTrigger>
                        <AccordionContent>
                            <div className="text-sm space-y-3 text-muted-foreground">
                                <p>
                                    Autoencoder, veriyi sıkıştırıp yeniden oluşturan bir sinir ağı modelidir.
                                </p>

                                <div className="space-y-2">
                                    <p className="font-medium text-foreground">Nasıl Çalışır:</p>
                                    <ol className="list-decimal list-inside space-y-1 ml-2">
                                        <li><strong>Encoder:</strong> Yüksek boyutlu veriyi düşük boyutlu temsile sıkıştırır</li>
                                        <li><strong>Latent Space:</strong> Verinin özet temsili (embedding)</li>
                                        <li><strong>Decoder:</strong> Düşük boyutlu temsili orijinal veriye geri çevirir</li>
                                    </ol>
                                </div>

                                <div className="space-y-2">
                                    <p className="font-medium text-foreground">Neden Kullanıyoruz:</p>
                                    <ul className="list-disc list-inside space-y-1 ml-2">
                                        <li><strong>Anomali Tespiti:</strong> Normal fonları iyi öğrenen model, anormal fonları kötü yeniden oluşturur</li>
                                        <li><strong>Embedding:</strong> Fonları 2D uzayda görselleştirmek için</li>
                                        <li><strong>Feature Learning:</strong> Gizli örüntüleri otomatik keşfetmek için</li>
                                    </ul>
                                </div>
                            </div>
                        </AccordionContent>
                    </AccordionItem>

                    <AccordionItem value="why-dl">
                        <AccordionTrigger className="text-sm">
                            <div className="flex items-center gap-2">
                                <Brain className="h-4 w-4" />
                                Neden Deep Learning?
                            </div>
                        </AccordionTrigger>
                        <AccordionContent>
                            <div className="text-sm space-y-3 text-muted-foreground">
                                <div className="space-y-2">
                                    <p className="font-medium text-foreground">Geleneksel Yöntemlerin Sınırlamaları:</p>
                                    <ul className="list-disc list-inside space-y-1 ml-2">
                                        <li>Lineer korelasyon sadece doğrusal ilişkileri yakalar</li>
                                        <li>Önceden tanımlanmış formüller (Sharpe, VaR) tek boyutlu</li>
                                        <li>İnsan tanımlı özellikler sınırlı</li>
                                    </ul>
                                </div>

                                <div className="space-y-2">
                                    <p className="font-medium text-foreground">Deep Learning Avantajları:</p>
                                    <ul className="list-disc list-inside space-y-1 ml-2">
                                        <li>Non-lineer ilişkileri keşfeder</li>
                                        <li>Otomatik özellik çıkarımı (feature learning)</li>
                                        <li>Yüksek boyutlu veriyi anlamlandırır</li>
                                        <li>Görselleştirilebilir embedding'ler üretir</li>
                                    </ul>
                                </div>
                            </div>
                        </AccordionContent>
                    </AccordionItem>

                    <AccordionItem value="crisp-dm">
                        <AccordionTrigger className="text-sm">
                            <div className="flex items-center gap-2">
                                <BookOpen className="h-4 w-4" />
                                CRISP-DM Metodolojisi
                            </div>
                        </AccordionTrigger>
                        <AccordionContent>
                            <div className="text-sm space-y-3 text-muted-foreground">
                                <p>
                                    Bu proje CRISP-DM (Cross-Industry Standard Process for Data Mining) metodolojisi ile geliştirildi:
                                </p>

                                <ol className="list-decimal list-inside space-y-2 ml-2">
                                    <li>
                                        <strong>Business Understanding:</strong>
                                        <span className="ml-1">KuveytTürk Portföy ihtiyaç analizi</span>
                                    </li>
                                    <li>
                                        <strong>Data Understanding:</strong>
                                        <span className="ml-1">TEFAS fon verilerinin keşfi</span>
                                    </li>
                                    <li>
                                        <strong>Data Preparation:</strong>
                                        <span className="ml-1">Veri temizleme, dönüştürme, TÜFE düzeltmesi</span>
                                    </li>
                                    <li>
                                        <strong>Modeling:</strong>
                                        <span className="ml-1">Autoencoder + ANN modelleri</span>
                                    </li>
                                    <li>
                                        <strong>Evaluation:</strong>
                                        <span className="ml-1">Risk segmentasyonu, backtest metrikleri</span>
                                    </li>
                                    <li>
                                        <strong>Deployment:</strong>
                                        <span className="ml-1">Web dashboard + API</span>
                                    </li>
                                </ol>
                            </div>
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
            </CardContent>
        </Card>
    );
};
