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
import { ArrowUpRight, Calendar } from 'lucide-react';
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
      <CardHeader>
        <div className="grid gap-2">
          <CardTitle className='flex items-center gap-2'>
            <Calendar className="h-5 w-5" />
            Agendamentos
            </CardTitle>
          <CardDescription>
            {selectedDate
              ? `Para ${formattedDate}`
              : 'Selecione um dia no calendário'}
          </CardDescription>
        </div>
      </CardHeader>
      <CardContent className="flex-1 flex flex-col gap-4">
        {dayAppointments.length > 0 ? (
          dayAppointments.map((app) => (
            <div
              key={app.id}
              className="relative grid gap-2 rounded-md border p-3 pt-4"
            >
              <span
                className={cn(
                  'absolute top-2 right-2 h-2.5 w-2.5 rounded-full',
                  statusColors[app.status]
                )}
              />
              <div className="flex w-full justify-between text-sm">
                <div className="font-medium">{app.clientName}</div>
                <div className="font-medium text-right">{app.professional}</div>
              </div>
              <div className="flex w-full justify-between text-sm text-muted-foreground">
                <div>
                  {app.vehicle} {app.plate && `• ${app.plate}`}
                </div>
                <div className="text-right">
                  <div>{format(app.dateTime, 'HH:mm')}</div>
                  {app.estimatedTime && (
                    <div className="text-xs">{app.estimatedTime}</div>
                  )}
                </div>
              </div>
              <div className="flex flex-wrap gap-1 pt-1">
                {app.services.map((service) => (
                  <Badge
                    key={service}
                    variant="outline"
                    className="font-normal"
                  >
                    {service}
                  </Badge>
                ))}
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
