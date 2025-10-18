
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
import { Avatar, AvatarFallback } from '@/components/ui/avatar';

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
  }, []);
  
  const cleanPhoneNumber = (phone: string) => phone.replace(/\D/g, '');

  const getInitials = (name: string) => {
    const names = name.split(' ');
    if (names.length > 1) {
      return `${names[0][0]}${names[names.length - 1][0]}`.toUpperCase();
    }
    return name.substring(0, 2).toUpperCase();
  };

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
                  <TableCell className="font-medium">
                     <div className="flex items-center gap-3">
                      <Avatar className="h-9 w-9">
                        <AvatarFallback className="bg-primary text-primary-foreground">
                          {getInitials(client.name)}
                        </AvatarFallback>
                      </Avatar>
                      <span>{client.name}</span>
                    </div>
                  </TableCell>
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
                        <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.894 11.892-1.99 0-3.902-.539-5.587-1.515L.057 24zM4.924 20.12c.594.303 1.259.47 1.95.471h.001c5.291 0 9.617-4.328 9.618-9.62.001-2.56-1.002-4.981-2.793-6.772-1.79-1.791-4.21-2.792-6.77-2.793-5.293 0-9.619 4.328-9.619 9.619 0 2.08.64 4.088 1.849 5.748l-.516 1.891 1.936-.506z"/>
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
