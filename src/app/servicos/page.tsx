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
import { Button } from '@/components/ui/button';
import { MoreHorizontal, PlusCircle } from 'lucide-react';
import { services } from '@/lib/data';
import type { Service } from '@/lib/types';
import { useState } from 'react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { EditServiceDialog } from './edit-service-dialog';
import { DeleteConfirmationDialog } from './delete-confirmation-dialog';

export default function ServicosPage() {
  const [serviceToEdit, setServiceToEdit] = useState<Service | undefined>(
    undefined
  );
  const [serviceToDelete, setServiceToDelete] = useState<Service | undefined>(
    undefined
  );
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [_, setForceRender] = useState(0);

  const handleEdit = (service: Service) => {
    setServiceToEdit(service);
  };

  const handleCloseEdit = () => {
    setServiceToEdit(undefined);
  };

  const handleSaveEdit = (updatedService: Service) => {
    const index = services.findIndex((s) => s.id === updatedService.id);
    if (index !== -1) {
      services[index] = updatedService;
    }
    handleCloseEdit();
    setForceRender(Math.random());
  };

  const handleDelete = (service: Service) => {
    setServiceToDelete(service);
  };

  const handleConfirmDelete = () => {
    if (!serviceToDelete) return;
    const index = services.findIndex((s) => s.id === serviceToDelete.id);
    if (index !== -1) {
      services.splice(index, 1);
    }
    setServiceToDelete(undefined);
    setForceRender(Math.random());
  };

  return (
    <>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Serviços</CardTitle>
            <CardDescription>
              Gerencie os serviços oferecidos pela sua estética automotiva.
            </CardDescription>
          </div>
          <Button onClick={() => setIsAddDialogOpen(true)}>
            <PlusCircle className="mr-2 h-4 w-4" />
            Novo Serviço
          </Button>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Serviço</TableHead>
                <TableHead>Profissional</TableHead>
                <TableHead>Tempo Médio</TableHead>
                <TableHead className="text-right">Valor</TableHead>
                <TableHead>
                  <span className="sr-only">Ações</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {services.map((service) => (
                <TableRow key={service.id}>
                  <TableCell className="font-medium">{service.name}</TableCell>
                  <TableCell>{service.professional}</TableCell>
                  <TableCell>{service.averageTime}</TableCell>
                  <TableCell className="text-right">
                    {service.value.toLocaleString('pt-BR', {
                      style: 'currency',
                      currency: 'BRL',
                    })}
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
                        <DropdownMenuItem onSelect={() => handleEdit(service)}>
                          Editar
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onSelect={() => handleDelete(service)}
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
      {serviceToEdit && (
        <EditServiceDialog
          service={serviceToEdit}
          onSave={handleSaveEdit}
          onClose={handleCloseEdit}
        />
      )}
      {serviceToDelete && (
        <DeleteConfirmationDialog
          isOpen={!!serviceToDelete}
          onConfirm={handleConfirmDelete}
          onCancel={() => setServiceToDelete(undefined)}
          itemName={serviceToDelete.name}
        />
      )}
    </>
  );
}
