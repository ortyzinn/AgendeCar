'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { analyzeServiceTrendsAction, State } from './actions';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Loader2, Zap, Clock, Users, Lightbulb } from 'lucide-react';
import { useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <Button type="submit" disabled={pending} className="w-full sm:w-auto">
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Analisando...
        </>
      ) : (
        <>
          Analisar Dados
          <Zap className="ml-2 h-4 w-4" />
        </>
      )}
    </Button>
  );
}

export function AiAssistantForm() {
  const initialState: State = { message: null, errors: {}, result: null };
  const [state, dispatch] = useFormState(analyzeServiceTrendsAction, initialState);
  const { toast } = useToast();

  useEffect(() => {
    if (state.message && !state.result) {
      toast({
        variant: 'destructive',
        title: 'Erro na Análise',
        description: state.message,
      });
    }
  }, [state, toast]);

  return (
    <div>
      <form action={dispatch} className="space-y-4">
        <div className="space-y-2">
          <Textarea
            name="historicalData"
            placeholder="Ex: 
- Lavagem Detalhada, 15/07/2024, 14:00
- Polimento Técnico, 15/07/2024, 09:00
- Higienização Interna, 14/07/2024, 11:00"
            rows={8}
            className="text-sm"
          />
          {state.errors?.historicalData && (
            <p className="text-sm font-medium text-destructive">
              {state.errors.historicalData}
            </p>
          )}
        </div>
        <SubmitButton />
      </form>

      {state.result && (
        <div className="mt-8 grid gap-6">
          <Card>
            <CardHeader className="flex-row items-center gap-3 space-y-0">
              <Users className="h-6 w-6 text-primary" />
              <CardTitle>Serviços Populares</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">{state.result.popularServices}</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex-row items-center gap-3 space-y-0">
              <Clock className="h-6 w-6 text-primary" />
              <CardTitle>Horários de Pico</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">{state.result.peakDemandTimes}</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex-row items-center gap-3 space-y-0">
              <Lightbulb className="h-6 w-6 text-primary" />
              <CardTitle>Otimizações Sugeridas</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                {state.result.suggestedOptimizations}
              </p>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
