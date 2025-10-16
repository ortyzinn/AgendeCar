import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { AiAssistantForm } from './ai-assistant-form';
import { Sparkles } from 'lucide-react';

export default function AssistentePage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Sparkles className="h-8 w-8 text-primary" />
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            Assistente de Otimização
          </h1>
          <p className="text-muted-foreground">
            Use a inteligência artificial para otimizar seu negócio.
          </p>
        </div>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Análise de Tendências de Serviços</CardTitle>
          <CardDescription>
            Cole ou descreva os dados históricos de serviços (tipo de serviço,
            data, etc.) no campo abaixo. A IA irá analisar os dados para
            identificar serviços populares, horários de pico e sugerir
            otimizações de equipe e recursos.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <AiAssistantForm />
        </CardContent>
      </Card>
    </div>
  );
}
