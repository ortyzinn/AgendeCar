'use client';
import Link from 'next/link';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge, badgeVariants } from '@/components/ui/badge';
import { appointments } from '@/lib/data';
import { ArrowUpRight } from 'lucide-react';
import { isToday } from 'date-fns';
import type { AppointmentStatus } from '@/lib/types';
import { cn } from '@/lib/utils';

const statusColors: Record<
  AppointmentStatus,
  'default' | 'secondary' | 'destructive' | 'outline' | 'success' | 'warning'
> = {
  Aguardando: 'destructive',
  'Em Andamento': 'warning',
  Finalizado: 'success',
};

export function UpcomingAppointments() {
  const todayAppointments = appointments
    .filter((a) => isToday(a.dateTime))
    .sort((a, b) => a.dateTime.getTime() - b.dateTime.getTime());

  return (
    <Card className="flex h-full flex-col">
      <CardHeader>
        <CardTitle>Agendamentos de Hoje</CardTitle>
        <CardDescription>
          {todayAppointments.length > 0
            ? `${todayAppointments.length} agendamentos para hoje.`
            : 'Nenhum agendamento para hoje.'}
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-1 grid gap-4">
        {todayAppointments.length > 0 ? (
          todayAppointments.map((app) => (
            <div
              key={app.id}
              className="flex items-center gap-4 rounded-md border p-3"
            >
              <div className="grid gap-1">
                <p className="text-sm font-medium leading-none">
                  {app.clientName}
                </p>
                <p className="text-sm text-muted-foreground">{app.service}</p>
              </div>
              <div className="ml-auto flex flex-col items-end gap-1">
                <p className="font-medium">
                  {app.dateTime.toLocaleTimeString('pt-BR', {
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </p>
                <Badge
                  className={cn(
                    badgeVariants({ variant: statusColors[app.status] }),
                    'text-xs whitespace-nowrap'
                  )}
                >
                  {app.status}
                </Badge>
              </div>
            </div>
          ))
        ) : (
          <div className="flex h-full items-center justify-center rounded-md border border-dashed">
            <p className="text-sm text-muted-foreground">
              Nenhum agendamento para hoje.
            </p>
          </div>
        )}
      </CardContent>
      <CardFooter>
        <Button asChild size="sm" className="w-full gap-1">
          <Link href="/agendamentos">
            Ver Todos os Agendamentos
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
