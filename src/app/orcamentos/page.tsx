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
import { PlusCircle, MoreHorizontal, FileText } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { estimates, appointments, completedJobs } from '@/lib/data';
import type { Estimate } from '@/lib/types';
import { cn } from '@/lib/utils';
import { useState } from 'react';
import { AddEstimateDialog } from './add-estimate-dialog';
import { EditEstimateDialog } from './edit-estimate-dialog';
import { DeleteConfirmationDialog } from './delete-confirmation-dialog';

export default function OrcamentosPage() {
  const [estimateToEdit, setEstimateToEdit] = useState<Estimate | undefined>(
    undefined
  );
  const [estimateToDelete, setEstimateToDelete] = useState<
    Estimate | undefined
  >(undefined);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [_, setForceRender] = useState(0);

  const handleEdit = (estimate: Estimate) => {
    setEstimateToEdit(estimate);
  };

  const handleCloseEdit = () => {
    setEstimateToEdit(undefined);
  };

  const handleSaveEdit = (updatedEstimate: Estimate) => {
    const index = estimates.findIndex((e) => e.id === updatedEstimate.id);
    if (index !== -1) {
      estimates[index] = updatedEstimate;
    }
    handleCloseEdit();
    setForceRender(Math.random());
  };

  const handleSaveNew = (newEstimate: Omit<Estimate, 'id'>) => {
    const newId = `ORC-${String(estimates.length + 1).padStart(3, '0')}`;
    estimates.unshift({ id: newId, ...newEstimate });
    setIsAddDialogOpen(false);
    setForceRender(Math.random());
  };

  const handleDelete = (estimate: Estimate) => {
    setEstimateToDelete(estimate);
  };

  const handleConfirmDelete = () => {
    if (!estimateToDelete) return;
    const index = estimates.findIndex((e) => e.id === estimateToDelete.id);
    if (index !== -1) {
      estimates.splice(index, 1);
    }
    setEstimateToDelete(undefined);
    setForceRender(Math.random());
  };

  const handleApprove = (estimate: Estimate) => {
    // 1. Create a new appointment
    const newAppointment = {
      id: `APP-${String(
        appointments.length + completedJobs.length + 1
      ).padStart(3, '0')}`,
      clientName: estimate.clientName,
      services: estimate.services,
      vehicle: estimate.vehicle,
      dateTime: estimate.dateTime, // Use dateTime from estimate
      professional: estimate.professional, // Use professional from estimate
      status: 'Aguardando' as const,
      value: estimate.value,
    };
    appointments.unshift(newAppointment);

    // 2. Remove the estimate from the list
    const index = estimates.findIndex((e) => e.id === estimate.id);
    if (index !== -1) {
      estimates.splice(index, 1);
    }

    // 3. Force re-render
    setForceRender(Math.random());

    // You might want to add a toast notification here to inform the user
    // that the estimate was approved and an appointment was created.
  };

  return (
    <>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div className="flex items-center gap-4">
            <FileText className="h-8 w-8 text-primary drop-shadow-[0_0_0.3rem_hsl(var(--primary))]" />
            <div>
              <CardTitle>Orçamentos</CardTitle>
              <CardDescription>
                Crie, edite e aprove seus orçamentos.
              </CardDescription>
            </div>
          </div>
          <Button onClick={() => setIsAddDialogOpen(true)}>
            <PlusCircle className="mr-2 h-4 w-4" />
            Novo Orçamento
          </Button>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Cliente</TableHead>
                <TableHead>Veículo</TableHead>
                <TableHead>Serviços</TableHead>
                <TableHead>Data</TableHead>
                <TableHead>Hora</TableHead>
                <TableHead>Profissional</TableHead>
                <TableHead className="text-right">Valor</TableHead>
                <TableHead>
                  <span className="sr-only">Ações</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {estimates.map((est) => (
                <TableRow key={est.id}>
                  <TableCell className="font-medium">
                    {est.clientName}
                  </TableCell>
                  <TableCell>{est.vehicle}</TableCell>
                  <TableCell>{est.services.join(', ')}</TableCell>
                  <TableCell>
                    {est.dateTime.toLocaleDateString('pt-BR', {
                      dateStyle: 'short',
                    })}
                  </TableCell>
                  <TableCell>
                    {est.dateTime.toLocaleTimeString('pt-BR', {
                      timeStyle: 'short',
                    })}
                  </TableCell>
                  <TableCell>{est.professional}</TableCell>
                  <TableCell className="text-right">
                    {est.value.toLocaleString('pt-BR', {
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
                        <DropdownMenuItem onSelect={() => handleApprove(est)}>
                          Aprovar e Agendar
                        </DropdownMenuItem>
                        <DropdownMenuItem onSelect={() => handleEdit(est)}>
                          Editar
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onSelect={() => handleDelete(est)}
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

      <AddEstimateDialog
        isOpen={isAddDialogOpen}
        onSave={handleSaveNew}
        onClose={() => setIsAddDialogOpen(false)}
      />

      {estimateToEdit && (
        <EditEstimateDialog
          estimate={estimateToEdit}
          onSave={handleSaveEdit}
          onClose={handleCloseEdit}
        />
      )}

      {estimateToDelete && (
        <DeleteConfirmationDialog
          isOpen={!!estimateToDelete}
          onConfirm={handleConfirmDelete}
          onCancel={() => setEstimateToDelete(undefined)}
          itemName={estimateToDelete.services.join(', ')}
        />
      )}
    </>
  );
}
