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
import { appointments } from '@/lib/data';
import { ArrowUpRight } from 'lucide-react';
import { isSameDay, format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import type { AppointmentStatus } from '@/lib/types';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';

const statusColors: Record<AppointmentStatus, string> = {
  Aguardando: 'bg-red-500',
  'Em Andamento': 'bg-yellow-500',
  Finalizado: 'bg-green-500',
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
              className="relative flex items-start gap-4 rounded-md border p-3 pt-4"
            >
              <span
                className={cn(
                  'absolute top-2 right-2 h-2.5 w-2.5 rounded-full',
                  statusColors[app.status]
                )}
              />
              <div className="grid flex-1 gap-1">
                <p className="text-sm font-medium leading-none">
                  {app.clientName}
                </p>
                <p className="text-sm text-muted-foreground">{app.vehicle}</p>
                <div className="flex flex-wrap gap-1 pt-1">
                  {app.services.map((service) => (
                    <Badge key={service} variant="secondary" className="font-normal">
                      {service}
                    </Badge>
                  ))}
                </div>
              </div>
              <div className="ml-auto flex flex-col items-end gap-1 text-sm">
                <p className="font-medium">{app.professional}</p>
                <p className="text-muted-foreground">{app.estimatedTime}</p>
              </div>
            </div>
          ))
        ) : (
          <div className="flex h-full items-center justify-center rounded-md border border-dashed">
            {selectedDate ? (
              <div className="text-center">
                <p className="font-medium">Nenhum Agendamento</p>
                <p className="text-sm text-muted-foreground">Para este Dia</p>
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">
                Selecione um dia.
              </p>
            )}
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
