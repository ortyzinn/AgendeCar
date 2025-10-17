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
import { MoreHorizontal, PlusCircle, Calendar, Wrench, CircleCheckBig, Clock } from 'lucide-react';
import { appointments, completedJobs } from '@/lib/data';
import type { Appointment, AppointmentStatus } from '@/lib/types';
import { cn } from '@/lib/utils';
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
} from '@/components/ui/dropdown-menu';
import { useState } from 'react';
import { EditAppointmentDialog } from './edit-appointment-dialog';
import { AddAppointmentDialog } from './add-appointment-dialog';
import { DeleteConfirmationDialog } from './delete-confirmation-dialog';

const statusVariant: Record<
  AppointmentStatus,
  'default' | 'secondary' | 'outline' | 'destructive' | 'success' | 'warning'
> = {
  Aguardando: 'destructive',
  'Em Andamento': 'warning',
  Finalizado: 'success',
};

export default function AgendamentosPage() {
  const [appointmentToEdit, setAppointmentToEdit] = useState<
    Appointment | undefined
  >(undefined);
  const [appointmentToDelete, setAppointmentToDelete] = useState<
    Appointment | undefined
  >(undefined);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  
  // We need a state to force re-render when data changes in memory
  const [_, setForceRender] = useState(0);

  const handleEdit = (appointment: Appointment) => {
    setAppointmentToEdit(appointment);
  };

  const handleCloseEdit = () => {
    setAppointmentToEdit(undefined);
  };
  
  const handleStatusChange = (appointment: Appointment, status: AppointmentStatus) => {
    const index = appointments.findIndex((a) => a.id === appointment.id);
    if (index !== -1) {
      appointments[index].status = status;
    }
    setForceRender(Math.random());
  };

  const handleSaveEdit = (updatedAppointment: Appointment) => {
    // In a real app, you'd update the data source here.
    console.log('Saving:', updatedAppointment);
    const index = appointments.findIndex((a) => a.id === updatedAppointment.id);
    if (index !== -1) {
      appointments[index] = updatedAppointment;
    }
    handleCloseEdit();
    setForceRender(Math.random()); // force re-render
  };

  const handleSaveNew = (newAppointment: Omit<Appointment, 'id'>) => {
    // In a real app, you'd update the data source here.
    console.log('Saving new:', newAppointment);
    const newId = `APP-${String(appointments.length + completedJobs.length + 1).padStart(3, '0')}`;
    appointments.unshift({ id: newId, ...newAppointment });
    setIsAddDialogOpen(false);
    setForceRender(Math.random()); // force re-render
  };

  const handleDelete = (appointment: Appointment) => {
    setAppointmentToDelete(appointment);
  };

  const handleConfirmDelete = () => {
    if (!appointmentToDelete) return;
    // In a real app, you'd update the data source here.
    console.log('Deleting:', appointmentToDelete);
    const index = appointments.findIndex((a) => a.id === appointmentToDelete.id);
    if (index !== -1) {
      appointments.splice(index, 1);
    }
    setAppointmentToDelete(undefined);
    setForceRender(Math.random()); // force re-render
  };
  
  const currentAppointments = appointments.filter(
    (app) => app.status !== 'Finalizado'
  );
  
  const finishedCount = appointments.filter(
    (app) => app.status === 'Finalizado'
  ).length;
  const inProgressCount = appointments.filter(
    (app) => app.status === 'Em Andamento'
  ).length;
  const waitingCount = appointments.filter(
    (app) => app.status === 'Aguardando'
  ).length;


  return (
    <div className="space-y-6">
      <div className="flex flex-row items-center justify-between">
        <div className='flex items-center gap-4'>
          <Calendar className="h-8 w-8 text-primary drop-shadow-[0_0_0.3rem_hsl(var(--primary))]" />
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
            <CardTitle className="text-sm font-medium">Serviços Finalizados</CardTitle>
            <CircleCheckBig className="h-6 w-6 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{finishedCount}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Serviços em Andamento</CardTitle>
            <Wrench className="h-6 w-6 text-yellow-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{inProgressCount}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Serviços na Espera</CardTitle>
            <Clock className="h-6 w-6 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{waitingCount}</div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardContent className="pt-6">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Cliente</TableHead>
                <TableHead>Serviços</TableHead>
                <TableHead>Veículo</TableHead>
                <TableHead>Data</TableHead>
                <TableHead>Hora</TableHead>
                <TableHead>Profissional</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>
                  <span className="sr-only">Ações</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {currentAppointments
                .sort((a, b) => b.dateTime.getTime() - a.dateTime.getTime())
                .map((app) => (
                  <TableRow key={app.id}>
                    <TableCell className="font-medium">
                      {app.clientName}
                    </TableCell>
                    <TableCell>{app.services.join(', ')}</TableCell>
                    <TableCell>{app.vehicle}</TableCell>
                    <TableCell>
                      {app.dateTime.toLocaleDateString('pt-BR', {
                        dateStyle: 'short',
                      })}
                    </TableCell>
                    <TableCell>
                      {app.dateTime.toLocaleTimeString('pt-BR', {
                        timeStyle: 'short',
                      })}
                    </TableCell>
                    <TableCell>{app.professional}</TableCell>
                    <TableCell>
                      <Badge
                        className={cn(
                          badgeVariants({ variant: statusVariant[app.status] }),
                          'whitespace-nowrap'
                        )}
                      >
                        {app.status}
                      </Badge>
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
                                <DropdownMenuItem onSelect={() => handleStatusChange(app, 'Aguardando')}>
                                  Aguardando
                                </DropdownMenuItem>
                                <DropdownMenuItem onSelect={() => handleStatusChange(app, 'Em Andamento')}>
                                  Em Andamento
                                </DropdownMenuItem>
                                <DropdownMenuItem onSelect={() => handleStatusChange(app, 'Finalizado')}>
                                  Finalizado
                                </DropdownMenuItem>
                              </DropdownMenuSubContent>
                            </DropdownMenuPortal>
                          </DropdownMenuSub>
                          <DropdownMenuItem onSelect={() => handleDelete(app)} className="text-destructive">
                            Excluir
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
            </TableBody>
          </Table>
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
