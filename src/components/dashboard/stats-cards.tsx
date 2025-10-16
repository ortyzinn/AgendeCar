'use client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { TrendingUp, FileText, CheckCircle } from 'lucide-react';
import { appointments, estimates } from '@/lib/data';

export function StatsCards() {
  const totalRevenue = appointments
    .filter((a) => a.status === 'Finalizado')
    .reduce((sum, a) => sum + a.value, 0);

  const openEstimates = estimates.filter(
    (e) => e.status === 'Em análise'
  ).length;

  const completedServices = appointments.filter(
    (a) => a.status === 'Finalizado'
  ).length;

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">
            Lucro Estimado (Mês)
          </CardTitle>
          <TrendingUp className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">
            {totalRevenue.toLocaleString('pt-BR', {
              style: 'currency',
              currency: 'BRL',
            })}
          </div>
          <p className="text-xs text-muted-foreground">
            Baseado nos serviços concluídos
          </p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">
            Orçamentos em Aberto
          </CardTitle>
          <FileText className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">+{openEstimates}</div>
          <p className="text-xs text-muted-foreground">
            Aguardando aprovação do cliente
          </p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Serviços Concluídos</CardTitle>
          <CheckCircle className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">+{completedServices}</div>
          <p className="text-xs text-muted-foreground">Neste mês</p>
        </CardContent>
      </Card>
    </div>
  );
}
