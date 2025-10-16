'use client';
import Link from 'next/link';
import {
  Card,
  CardContent,
  CardDescription,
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
    <Card className="h-full">
      <CardHeader className="flex flex-row items-start justify-between">
        <div className="space-y-1.5">
          <CardTitle>Agendamentos de Hoje</CardTitle>
          <CardDescription>
            {todayAppointments.length} agendamentos para hoje.
          </CardDescription>
        </div>
        <Button asChild size="sm" className="gap-1">
          <Link href="/agendamentos">
            Ver Todos
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </Button>
      </CardHeader>
      <CardContent className="grid gap-4">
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
          <div className="flex h-32 items-center justify-center rounded-md border border-dashed">
            <p className="text-sm text-muted-foreground">
              Nenhum agendamento para hoje.
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
