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
import { PlusCircle, MoreHorizontal, FileText, CalendarCheck } from 'lucide-react';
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
import { useToast } from '@/hooks/use-toast';
import { isWithinInterval, startOfMonth, endOfMonth } from 'date-fns';


export default function OrcamentosPage() {
  const [estimateToEdit, setEstimateToEdit] = useState<Estimate | undefined>(
    undefined
  );
  const [estimateToDelete, setEstimateToDelete] = useState<
    Estimate | undefined
  >(undefined);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [_, setForceRender] = useState(0);
  const { toast } = useToast();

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
    const newAppointment = {
      id: `APP-${String(
        appointments.length + completedJobs.length + 1
      ).padStart(3, '0')}`,
      clientName: estimate.clientName,
      services: estimate.services,
      vehicle: estimate.vehicle,
      dateTime: estimate.dateTime,
      professional: estimate.professional,
      status: 'Aguardando' as const,
      value: estimate.value,
      estimatedTime: estimate.estimatedTime,
    };
    appointments.unshift(newAppointment);

    // Don't remove the estimate, just notify the user.
    setForceRender(Math.random());

    toast({
      title: 'Orçamento Aprovado!',
      description: 'Um novo agendamento foi criado com base neste orçamento.',
    });
  };

  const now = new Date();
  const startOfThisMonth = startOfMonth(now);
  const endOfThisMonth = endOfMonth(now);

  const monthlyEstimatesCount = estimates.filter((est) =>
    isWithinInterval(est.dateTime, {
      start: startOfThisMonth,
      end: endOfThisMonth,
    })
  ).length;

  return (
    <div className="space-y-6">
      <div className="flex flex-row items-center justify-between">
        <div className="flex items-center gap-4">
          <FileText className="h-8 w-8 text-primary drop-shadow-[0_0_0.3rem_hsl(var(--primary))]" />
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Orçamentos</h1>
            <p className="text-muted-foreground">
              Crie, edite e aprove seus orçamentos.
            </p>
          </div>
        </div>
        <Button onClick={() => setIsAddDialogOpen(true)}>
          <PlusCircle className="mr-2 h-4 w-4" />
          Novo Orçamento
        </Button>
      </div>

       <Card>
        <CardHeader>
          <CardTitle className="text-lg font-medium">Resumo Mensal</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Métrica</TableHead>
                <TableHead className="text-right">Valor</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow>
                <TableCell className="font-medium flex items-center gap-2">
                  <CalendarCheck className="h-5 w-5 text-indigo-500" />
                  Orçamentos no Mês
                </TableCell>
                <TableCell className="text-right text-lg font-bold">{monthlyEstimatesCount}</TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </CardContent>
      </Card>


      <Card>
        <CardContent className="pt-6">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Cliente</TableHead>
                <TableHead>Veículo</TableHead>
                <TableHead>Serviços</TableHead>
                <TableHead>Data</TableHead>
                <TableHead>Tempo Estimado</TableHead>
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
                  <TableCell>{est.estimatedTime}</TableCell>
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
    </div>
  );
}
