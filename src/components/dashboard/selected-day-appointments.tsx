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
import { isSameDay, format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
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

interface SelectedDayAppointmentsProps {
  selectedDate: Date | undefined;
}

export function SelectedDayAppointments({
  selectedDate,
}: SelectedDayAppointmentsProps) {
  const dayAppointments = appointments
    .filter((a) => selectedDate && isSameDay(a.dateTime, selectedDate))
    .sort((a, b) => a.dateTime.getTime() - b.dateTime.getTime());

  const formattedDate = selectedDate
    ? format(selectedDate, "d 'de' MMMM", { locale: ptBR })
    : 'Nenhuma data selecionada';

  return (
    <Card className="flex h-full flex-col">
       <CardHeader className="flex flex-row items-center">
        <div className="grid gap-2">
          <CardTitle>Agendamentos</CardTitle>
          <CardDescription>
            {selectedDate
              ? `Para ${formattedDate}`
              : 'Selecione um dia no calendário'}
          </CardDescription>
        </div>
      </CardHeader>
      <CardContent className="flex-1 grid gap-4">
        {dayAppointments.length > 0 ? (
          dayAppointments.map((app) => (
            <div
              key={app.id}
              className="flex items-center gap-4 rounded-md border p-3"
            >
              <div className="grid gap-1">
                <p className="text-sm font-medium leading-none">
                  {app.clientName}
                </p>
                <p className="text-sm text-muted-foreground">{app.services.join(', ')}</p>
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
              {selectedDate
                ? 'Nenhum agendamento para este dia.'
                : 'Selecione um dia.'}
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
