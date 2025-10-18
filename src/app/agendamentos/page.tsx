
'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge, badgeVariants } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  MoreHorizontal,
  PlusCircle,
  Calendar as CalendarIcon,
  Wrench,
  CircleCheckBig,
  Clock,
  Filter,
} from 'lucide-react';
import { appointments, completedJobs, clients } from '@/lib/data';
import type { Appointment, AppointmentStatus, Client, Vehicle } from '@/lib/types';
import { cn, checkAvailability, parseTime } from '@/lib/utils';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
  DropdownMenuPortal,
  DropdownMenuCheckboxItem,
  DropdownMenuSeparator,
} from '@/components/ui/dropdown-menu';
import { useState } from 'react';
import { EditAppointmentDialog } from './edit-appointment-dialog';
import { AddAppointmentDialog } from './add-appointment-dialog';
import { DeleteConfirmationDialog } from './delete-confirmation-dialog';
import { addMinutes, format, isWithinInterval } from 'date-fns';
import { useToast } from '@/hooks/use-toast';
import { DateRange } from 'react-day-picker';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';

const statusIndicator: Record<AppointmentStatus, string> = {
  Aguardando: 'bg-red-500',
  'Em Andamento': 'bg-yellow-500',
  Finalizado: 'bg-green-500',
};


export default function AgendamentosPage() {
  const [appointmentToEdit, setAppointmentToEdit] = useState<
    Appointment | undefined
  >(undefined);
  const [appointmentToDelete, setAppointmentToDelete] = useState<
    Appointment | undefined
  >(undefined);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);

  const [_, setForceRender] = useState(0);
  const [statusFilter, setStatusFilter] =
    useState<AppointmentStatus | 'Todos'>('Todos');
  const [dateRange, setDateRange] = useState<DateRange | undefined>(undefined);
  const { toast } = useToast();

  const handleEdit = (appointment: Appointment) => {
    setAppointmentToEdit(appointment);
  };

  const handleCloseEdit = () => {
    setAppointmentToEdit(undefined);
  };

  const handleStatusChange = (
    appointment: Appointment,
    status: AppointmentStatus
  ) => {
    const index = appointments.findIndex((a) => a.id === appointment.id);
    if (index !== -1) {
      appointments[index].status = status;
    }
    setForceRender(Math.random());
  };

  const handleSaveEdit = (updatedAppointment: Appointment) => {
    const duration = parseTime(updatedAppointment.estimatedTime || '0 min');
    const appointmentEnd = addMinutes(updatedAppointment.dateTime, duration);

    const isAvailable = checkAvailability(
      updatedAppointment.professional,
      updatedAppointment.dateTime,
      appointmentEnd,
      updatedAppointment.id
    );

    if (!isAvailable) {
      toast({
        variant: 'destructive',
        title: 'Horário Indisponível',
        description: `O profissional ${updatedAppointment.professional} já possui um agendamento neste horário.`,
      });
      return;
    }
    
    const index = appointments.findIndex((a) => a.id === updatedAppointment.id);
    if (index !== -1) {
      appointments[index] = updatedAppointment;
    }
    handleCloseEdit();
    setForceRender(Math.random());
  };

  const handleSaveNew = (
    newAppointment: Omit<Appointment, 'id'>,
    clientData: { email?: string; phone?: string }
  ) => {
     const duration = parseTime(newAppointment.estimatedTime || '0 min');
    const appointmentEnd = addMinutes(newAppointment.dateTime, duration);

    const isAvailable = checkAvailability(
      newAppointment.professional,
      newAppointment.dateTime,
      appointmentEnd
    );

    if (!isAvailable) {
      toast({
        variant: 'destructive',
        title: 'Horário Indisponível',
        description: `O profissional ${newAppointment.professional} já possui um agendamento neste horário.`,
      });
      return;
    }

    const newId = `APP-${String(
      appointments.length + completedJobs.length + 1
    ).padStart(3, '0')}`;
    appointments.unshift({ id: newId, ...newAppointment });

    // Check if it's a new client, and if so, add to the clients list.
    const clientExists = clients.some(
      (c) =>
        c.name === newAppointment.clientName
    );
    if (!clientExists) {
      const newClient: Client = {
        id: `CLI-${String(clients.length + 1).padStart(3, '0')}`,
        name: newAppointment.clientName,
        phone: clientData.phone || '',
        email: clientData.email || '',
        vehicles: [{ model: newAppointment.vehicle, plate: newAppointment.plate || '' }],
      };
      clients.unshift(newClient);
    }

    setIsAddDialogOpen(false);
    setForceRender(Math.random());
  };

  const handleDelete = (appointment: Appointment) => {
    setAppointmentToDelete(appointment);
  };

  const handleConfirmDelete = () => {
    if (!appointmentToDelete) return;
    const index = appointments.findIndex(
      (a) => a.id === appointmentToDelete.id
    );
    if (index !== -1) {
      appointments.splice(index, 1);
    }
    setAppointmentToDelete(undefined);
    setForceRender(Math.random());
  };

  const finishedCount = appointments.filter(
    (app) => app.status === 'Finalizado'
  ).length;
  const inProgressCount = appointments.filter(
    (app) => app.status === 'Em Andamento'
  ).length;
  const waitingCount = appointments.filter(
    (app) => app.status === 'Aguardando'
  ).length;

  const filteredAppointments = appointments
    .filter((app) => statusFilter === 'Todos' || app.status === statusFilter)
    .filter((app) => {
      if (!dateRange || !dateRange.from) return true;
      const to = dateRange.to || dateRange.from; // If only one day is selected, use it for both start and end
      return isWithinInterval(app.dateTime, { start: dateRange.from, end: to });
    })
    .sort((a, b) => b.dateTime.getTime() - a.dateTime.getTime());
    
  const getInitials = (name: string) => {
    const names = name.split(' ');
    if (names.length > 1) {
      return `${names[0][0]}${names[names.length - 1][0]}`.toUpperCase();
    }
    return name.substring(0, 2).toUpperCase();
  };


  return (
    <div className="space-y-6">
      <div className="flex flex-row items-center justify-between">
        <div className="flex items-center gap-4">
          <CalendarIcon className="h-8 w-8 text-primary drop-shadow-[0_0_0.3rem_hsl(var(--primary))]" />
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Agendamentos</h1>
            <p className="text-muted-foreground">
              Gerencie todos os seus agendamentos aqui.
            </p>
          </div>
        </div>
        <Button onClick={() => setIsAddDialogOpen(true)}>
          <PlusCircle className="mr-2 h-4 w-4" />
          Novo Agendamento
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Serviços Finalizados
            </CardTitle>
            <CircleCheckBig className="h-6 w-6 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{finishedCount}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Serviços em Andamento
            </CardTitle>
            <Wrench className="h-6 w-6 text-yellow-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{inProgressCount}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Serviços na Espera
            </CardTitle>
            <Clock className="h-6 w-6 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{waitingCount}</div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-end gap-2">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="sm" className="h-8 gap-1">
                  <Filter className="h-3.5 w-3.5" />
                  <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
                    Filtrar por Status
                  </span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuLabel>Status</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuCheckboxItem
                  checked={statusFilter === 'Todos'}
                  onSelect={() => setStatusFilter('Todos')}
                >
                  Todos
                </DropdownMenuCheckboxItem>
                <DropdownMenuCheckboxItem
                  checked={statusFilter === 'Aguardando'}
                  onSelect={() => setStatusFilter('Aguardando')}
                >
                  Aguardando
                </DropdownMenuCheckboxItem>
                <DropdownMenuCheckboxItem
                  checked={statusFilter === 'Em Andamento'}
                  onSelect={() => setStatusFilter('Em Andamento')}
                >
                  Em Andamento
                </DropdownMenuCheckboxItem>
                <DropdownMenuCheckboxItem
                  checked={statusFilter === 'Finalizado'}
                  onSelect={() => setStatusFilter('Finalizado')}
                >
                  Finalizado
                </DropdownMenuCheckboxItem>
              </DropdownMenuContent>
            </DropdownMenu>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  id="date"
                  variant={'outline'}
                  size="sm"
                  className={cn(
                    'h-8 w-[240px] justify-start text-left font-normal',
                    !dateRange && 'text-muted-foreground'
                  )}
                >
                  <CalendarIcon className="mr-2 h-3.5 w-3.5" />
                  {dateRange?.from ? (
                    dateRange.to ? (
                      <>
                        {format(dateRange.from, 'LLL dd, y')} -{' '}
                        {format(dateRange.to, 'LLL dd, y')}
                      </>
                    ) : (
                      format(dateRange.from, 'LLL dd, y')
                    )
                  ) : (
                    <span>Selecione um período</span>
                  )}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="end">
                <Calendar
                  initialFocus
                  mode="range"
                  defaultMonth={dateRange?.from}
                  selected={dateRange}
                  onSelect={setDateRange}
                  numberOfMonths={2}
                />
              </PopoverContent>
            </Popover>
          </div>
        </CardHeader>
        <CardContent className="pt-0">
          <TooltipProvider>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Cliente</TableHead>
                  <TableHead>Serviços</TableHead>
                  <TableHead>Veículo</TableHead>
                  <TableHead>Placa</TableHead>
                  <TableHead>Data e Hora</TableHead>
                  <TableHead>Tempo Estimado</TableHead>
                  <TableHead>Profissional</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>
                    <span className="sr-only">Ações</span>
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredAppointments.map((app) => (
                  <TableRow key={app.id}>
                    <TableCell className="font-medium">
                      <div className="flex items-center gap-3">
                        <Avatar className="h-9 w-9">
                          <AvatarFallback className="bg-primary text-primary-foreground">
                            {getInitials(app.clientName)}
                          </AvatarFallback>
                        </Avatar>
                        <span>{app.clientName}</span>
                      </div>
                    </TableCell>
                    <TableCell>{app.services.join(', ')}</TableCell>
                    <TableCell>{app.vehicle}</TableCell>
                    <TableCell>{app.plate}</TableCell>
                    <TableCell>
                      {app.dateTime.toLocaleString('pt-BR', {
                        dateStyle: 'short',
                        timeStyle: 'short',
                      })}
                    </TableCell>
                    <TableCell>{app.estimatedTime}</TableCell>
                    <TableCell>{app.professional}</TableCell>
                    <TableCell className="text-center">
                      <Tooltip>
                        <TooltipTrigger asChild>
                           <div className={cn('mx-auto h-3 w-3 rounded-full', statusIndicator[app.status])} />
                        </TooltipTrigger>
                        <TooltipContent>
                          <p>{app.status}</p>
                        </TooltipContent>
                      </Tooltip>
                    </TableCell>
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button
                            aria-haspopup="true"
                            size="icon"
                            variant="ghost"
                          >
                            <MoreHorizontal className="h-4 w-4" />
                            <span className="sr-only">Toggle menu</span>
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuLabel>Ações</DropdownMenuLabel>
                          <DropdownMenuItem onSelect={() => handleEdit(app)}>
                            Editar
                          </DropdownMenuItem>
                          <DropdownMenuSub>
                            <DropdownMenuSubTrigger>
                              Alterar Status
                            </DropdownMenuSubTrigger>
                            <DropdownMenuPortal>
                              <DropdownMenuSubContent>
                                <DropdownMenuItem
                                  onSelect={() =>
                                    handleStatusChange(app, 'Aguardando')
                                  }
                                  className="flex items-center gap-2"
                                >
                                  <div className="h-2 w-2 rounded-full bg-red-500" />
                                  Aguardando
                                </DropdownMenuItem>
                                <DropdownMenuItem
                                  onSelect={() =>
                                    handleStatusChange(app, 'Em Andamento')
                                  }
                                  className="flex items-center gap-2"
                                >
                                  <div className="h-2 w-2 rounded-full bg-yellow-500" />
                                  Em Andamento
                                </DropdownMenuItem>
                                <DropdownMenuItem
                                  onSelect={() =>
                                    handleStatusChange(app, 'Finalizado')
                                  }
                                  className="flex items-center gap-2"
                                >
                                  <div className="h-2 w-2 rounded-full bg-green-500" />
                                  Finalizado
                                </DropdownMenuItem>
                              </DropdownMenuSubContent>
                            </DropdownMenuPortal>
                          </DropdownMenuSub>
                          <DropdownMenuItem
                            onSelect={() => handleDelete(app)}
                            className="text-destructive"
                          >
                            Excluir
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TooltipProvider>
        </CardContent>
      </Card>
      {appointmentToEdit && (
        <EditAppointmentDialog
          appointment={appointmentToEdit}
          onSave={handleSaveEdit}
          onClose={handleCloseEdit}
        />
      )}
      <AddAppointmentDialog
        isOpen={isAddDialogOpen}
        onSave={handleSaveNew}
        onClose={() => setIsAddDialogOpen(false)}
      />
      {appointmentToDelete && (
        <DeleteConfirmationDialog
          isOpen={!!appointmentToDelete}
          onConfirm={handleConfirmDelete}
          onCancel={() => setAppointmentToDelete(undefined)}
          itemName={appointmentToDelete.services.join(', ')}
        />
      )}
    </div>
  );
}
