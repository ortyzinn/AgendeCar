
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
                        fill="currentColor"
                        className="text-green-500"
                      >
                        <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38c1.47.79 3.13 1.21 4.79 1.21h.01c5.46 0 9.91-4.45 9.91-9.91s-4.45-9.91-9.91-9.91zM17.22 15.2c-.21.19-.74.58-1.14.83-.4.25-.81.28-1.18.15-.37-.13-1.52-.71-2.9-2.14-1.08-1.08-1.81-2.41-2.09-2.9-.28-.49-.12-1 .09-1.29.19-.25.4-.33.58-.33s.34.01.5.09c.16.08.35.38.5.58.15.2.2.26.3.43.1.17.05.34-.02.52-.07.18-.33.58-.46.73-.13.15-.26.31-.12.58.14.27.64.99 1.38 1.67.92.86 1.72 1.13 1.95 1.28.23.15.37.12.51-.03.14-.15.62-.71.78-.96.16-.25.32-.21.54-.12.22.09 1.38.65 1.62.77.24.12.4.18.45.28.05.1.02.57-.19.76z"/>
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
