
'use client';

import {
  Card,
  CardContent,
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
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  MoreHorizontal,
  PlusCircle,
  Search,
  Users,
  CalendarPlus,
  Wrench,
  Phone,
} from 'lucide-react';
import { clients } from '@/lib/data';
import type { Client } from '@/lib/types';
import { useState, useMemo } from 'react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { AddClientDialog } from './add-client-dialog';
import { EditClientDialog } from './edit-client-dialog';
import { DeleteConfirmationDialog } from './delete-confirmation-dialog';
import { AddAppointmentDialog } from '@/app/agendamentos/add-appointment-dialog';
import { appointments, completedJobs } from '@/lib/data';
import type { Appointment } from '@/lib/types';
import Link from 'next/link';

export default function ClientesPage() {
  const [clientToEdit, setClientToEdit] = useState<Client | undefined>(
    undefined
  );
  const [clientToDelete, setClientToDelete] = useState<Client | undefined>(
    undefined
  );
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [_, setForceRender] = useState(0);
  const [searchTerm, setSearchTerm] = useState('');

  const [isAppointmentDialogOpen, setIsAppointmentDialogOpen] =
    useState(false);
  const [selectedClientForAppointment, setSelectedClientForAppointment] =
    useState<Client | null>(null);

  const handleEdit = (client: Client) => {
    setClientToEdit(client);
  };

  const handleOpenAppointmentDialog = (client: Client) => {
    setSelectedClientForAppointment(client);
    setIsAppointmentDialogOpen(true);
  };

  const handleCloseEdit = () => {
    setClientToEdit(undefined);
  };

  const handleSaveEdit = (updatedClient: Client) => {
    const index = clients.findIndex((c) => c.id === updatedClient.id);
    if (index !== -1) {
      clients[index] = updatedClient;
    }
    handleCloseEdit();
    setForceRender(Math.random());
  };

  const handleSaveNew = (newClient: Omit<Client, 'id'>) => {
    const newId = `CLI-${String(clients.length + 1).padStart(3, '0')}`;
    clients.unshift({ id: newId, ...newClient });
    setIsAddDialogOpen(false);
    setForceRender(Math.random());
  };

  const handleSaveNewAppointment = (
    newAppointment: Omit<Appointment, 'id'>
  ) => {
    const newId = `APP-${String(
      appointments.length + completedJobs.length + 1
    ).padStart(3, '0')}`;
    appointments.unshift({ id: newId, ...newAppointment });
    setIsAppointmentDialogOpen(false);
    // You might want to refresh other parts of your app here
  };

  const handleDelete = (client: Client) => {
    setClientToDelete(client);
  };

  const handleConfirmDelete = () => {
    if (!clientToDelete) return;
    const index = clients.findIndex((c) => c.id === clientToDelete.id);
    if (index !== -1) {
      clients.splice(index, 1);
    }
    setClientToDelete(undefined);
    setForceRender(Math.random());
  };

  const filteredClients = clients.filter(
    (client) =>
      client.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      client.vehicles.some((v) =>
        v.plate.toLowerCase().includes(searchTerm.toLowerCase())
      )
  );

  const clientServicesHistory = useMemo(() => {
    const history = new Map<
      string,
      { clientName: string; vehicle: string; services: Set<string> }
    >();
    const completedAppointments = appointments.filter(
      (app) => app.status === 'Finalizado'
    );

    completedAppointments.forEach((app) => {
      const key = `${app.clientName}|${app.vehicle}`;
      if (!history.has(key)) {
        history.set(key, {
          clientName: app.clientName,
          vehicle: app.vehicle,
          services: new Set<string>(),
        });
      }
      app.services.forEach((service) => {
        history.get(key)!.services.add(service);
      });
    });

    return Array.from(history.values());
  }, [appointments]);
  
  const cleanPhoneNumber = (phone: string) => phone.replace(/\D/g, '');


  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <Users className="h-8 w-8 text-primary drop-shadow-[0_0_0.3rem_hsl(var(--primary))]" />
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Clientes</h1>
            <p className="text-muted-foreground">
              Gerencie sua base de clientes.
            </p>
          </div>
        </div>
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <div className="relative">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Buscar por nome ou placa..."
              className="pl-8 sm:w-[300px]"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <Button
            className="w-full sm:w-auto"
            onClick={() => setIsAddDialogOpen(true)}
          >
            <PlusCircle className="mr-2 h-4 w-4" />
            Novo Cliente
          </Button>
        </div>
      </div>
      <Card>
        <CardContent className="pt-6">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Nome</TableHead>
                <TableHead>Telefone</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Veículo(s)</TableHead>
                <TableHead>Placa(s)</TableHead>
                <TableHead>
                  <span className="sr-only">Ações</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredClients.map((client) => (
                <TableRow key={client.id}>
                  <TableCell className="font-medium">{client.name}</TableCell>
                  <TableCell>
                     <Link
                      href={`https://wa.me/55${cleanPhoneNumber(
                        client.phone
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 hover:text-primary transition-colors"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        className="text-green-500"
                        fill="currentColor"
                      >
                         <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.487 5.235 3.487 8.413 0 6.557-5.338 11.892-11.894 11.892-1.99 0-3.903-.523-5.587-1.474l-6.353 1.686a.493.493 0 0 1-.599-.645zM6.487 18.24l.413.248c1.523.912 3.283 1.401 5.076 1.401 5.448 0 9.886-4.434 9.889-9.885.002-5.451-4.437-9.884-9.888-9.884-5.452 0-9.888 4.434-9.888 9.884 0 2.05.604 4.028 1.734 5.743l.28.432-1.223 4.449 4.546-1.203zM14.93 14.394S14.34 16.14 14.07 16.59c-.27.45-.83.6-1.12.61-.3.01-1.87-.22-3.57-1.89-2.3-2.29-3.79-5.11-3.9-5.32-.11-.21-.69-1.58.26-3.01.88-1.33 1.85.0 2.11.26.26.26.83 2.11.95 2.23.12.12.18.29.06.51s-.3.35-.6.61c-.3.26-1.42 1.48-1.12 2.04.3 1.08 2.29 3.1 4.54 3.52.27.05.83.0 1.12-.26.29-.26.45-1.9 1.04-2.5.59-.61 1.04-.51 1.04-.51z"></path>
                      </svg>
                      {client.phone}
                    </Link>
                  </TableCell>
                  <TableCell>{client.email}</TableCell>
                  <TableCell>
                    {client.vehicles.map((v) => v.model).join(', ')}
                  </TableCell>
                  <TableCell>
                    {client.vehicles.map((v) => v.plate).join(', ')}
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
                        <DropdownMenuItem
                          onSelect={() => handleOpenAppointmentDialog(client)}
                        >
                          <CalendarPlus className="mr-2 h-4 w-4" />
                          Criar Agendamento
                        </DropdownMenuItem>
                        <DropdownMenuItem onSelect={() => handleEdit(client)}>
                          Editar
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onSelect={() => handleDelete(client)}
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
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Wrench className="h-5 w-5" />
            Serviços de Clientes
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Nome do Cliente</TableHead>
                <TableHead>Veículo</TableHead>
                <TableHead>Serviços Realizados</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {clientServicesHistory.map((history, index) => (
                <TableRow key={index}>
                  <TableCell className="font-medium">
                    {history.clientName}
                  </TableCell>
                  <TableCell>{history.vehicle}</TableCell>
                  <TableCell>
                    {Array.from(history.services).join(', ')}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <AddClientDialog
        isOpen={isAddDialogOpen}
        onSave={handleSaveNew}
        onClose={() => setIsAddDialogOpen(false)}
      />

      {clientToEdit && (
        <EditClientDialog
          client={clientToEdit}
          onSave={handleSaveEdit}
          onClose={handleCloseEdit}
        />
      )}

      {clientToDelete && (
        <DeleteConfirmationDialog
          isOpen={!!clientToDelete}
          onConfirm={handleConfirmDelete}
          onCancel={() => setClientToDelete(undefined)}
          itemName={clientToDelete.name}
        />
      )}

      {isAppointmentDialogOpen && (
        <AddAppointmentDialog
          isOpen={isAppointmentDialogOpen}
          onSave={(newAppointment, clientData) =>
            handleSaveNewAppointment(newAppointment)
          }
          onClose={() => setIsAppointmentDialogOpen(false)}
          initialClient={selectedClientForAppointment}
        />
      )}
    </div>
  );
}
