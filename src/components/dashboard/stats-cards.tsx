'use client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { TrendingUp, FileText, CheckCircle, Clock } from 'lucide-react';
import { appointments, estimates } from '@/lib/data';

export function StatsCards() {
  const totalRevenue = appointments
    .filter((a) => a.status === 'Finalizado')
    .reduce((sum, a) => sum + a.value, 0);

  const waitingForService = appointments.filter(
    (a) => a.status === 'Aguardando'
  ).length;

  const completedServices = appointments.filter(
    (a) => a.status === 'Finalizado'
  ).length;

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      <Card>
        <div className="flex h-full items-center justify-between p-6">
          <div>
            <CardHeader className="p-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Lucro Estimado (Mês)
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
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
          </div>
          <TrendingUp className="h-6 w-6 text-accent" />
        </div>
      </Card>
      <Card>
        <div className="flex h-full items-center justify-between p-6">
          <div>
            <CardHeader className="p-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Aguardando Serviço
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="text-2xl font-bold">+{waitingForService}</div>
              <p className="text-xs text-muted-foreground">
                Veículos na fila de espera
              </p>
            </CardContent>
          </div>
          <Clock className="h-5 w-5 text-yellow-500" />
        </div>
      </Card>
      <Card>
        <div className="flex h-full items-center justify-between p-6">
          <div>
            <CardHeader className="p-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Serviços Concluídos
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="text-2xl font-bold">+{completedServices}</div>
              <p className="text-xs text-muted-foreground">Neste mês</p>
            </CardContent>
          </div>
          <CheckCircle className="h-7 w-7 text-green-500" />
        </div>
      </Card>
    </div>
  );
}
