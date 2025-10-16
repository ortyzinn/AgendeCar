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
import { PlusCircle, MoreHorizontal } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
} from '@/components/ui/dropdown-menu';
import { estimates } from '@/lib/data';
import type { Estimate, EstimateStatus } from '@/lib/types';
import { cn } from '@/lib/utils';
import { useState } from 'react';
import { AddEstimateDialog } from './add-estimate-dialog';
import { EditEstimateDialog } from './edit-estimate-dialog';
import { DeleteConfirmationDialog } from './delete-confirmation-dialog';

const statusVariant: Record<
  EstimateStatus,
  'success' | 'warning' | 'destructive'
> = {
  Aprovado: 'success',
  'Em análise': 'warning',
  Recusado: 'destructive',
};

export default function OrcamentosPage() {
  const [estimateToEdit, setEstimateToEdit] = useState<Estimate | undefined>(
    undefined
  );
  const [estimateToDelete, setEstimateToDelete] = useState<
    Estimate | undefined
  >(undefined);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);

  const handleEdit = (estimate: Estimate) => {
    setEstimateToEdit(estimate);
  };

  const handleCloseEdit = () => {
    setEstimateToEdit(undefined);
  };

  const handleSaveEdit = (updatedEstimate: Estimate) => {
    // In a real app, you'd update the data source here.
    console.log('Saving:', updatedEstimate);
    const index = estimates.findIndex((e) => e.id === updatedEstimate.id);
    if (index !== -1) {
      estimates[index] = updatedEstimate;
    }
    handleCloseEdit();
  };

  const handleSaveNew = (newEstimate: Omit<Estimate, 'id'>) => {
    // In a real app, you'd update the data source here.
    console.log('Saving new:', newEstimate);
    const newId = `ORC-${String(estimates.length + 1).padStart(3, '0')}`;
    estimates.unshift({ id: newId, ...newEstimate });
    setIsAddDialogOpen(false);
  };

  const handleDelete = (estimate: Estimate) => {
    setEstimateToDelete(estimate);
  };

  const handleConfirmDelete = () => {
    if (!estimateToDelete) return;
    // In a real app, you'd update the data source here.
    console.log('Deleting:', estimateToDelete);
    const index = estimates.findIndex((e) => e.id === estimateToDelete.id);
    if (index !== -1) {
      estimates.splice(index, 1);
    }
    setEstimateToDelete(undefined);
  };
  
  const handleStatusChange = (estimate: Estimate, status: EstimateStatus) => {
    console.log('Changing status of', estimate.id, 'to', status);
    const index = estimates.findIndex((e) => e.id === estimate.id);
    if (index !== -1) {
      estimates[index].status = status;
      // Force a re-render by creating a new array
      // In a real app with state management, this would be handled differently.
      setEstimateToEdit(undefined); // just to trigger a re-render
    }
  };

  return (
    <>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Orçamentos</CardTitle>
            <CardDescription>
              Crie, edite e aprove seus orçamentos.
            </CardDescription>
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
                <TableHead>Serviço</TableHead>
                <TableHead>Tempo Estimado</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Valor</TableHead>
                <TableHead>
                  <span className="sr-only">Ações</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {estimates.map((est) => (
                <TableRow key={est.id}>
                  <TableCell className="font-medium">{est.clientName}</TableCell>
                  <TableCell>{est.vehicle}</TableCell>
                  <TableCell>{est.service}</TableCell>
                  <TableCell>{est.estimatedTime}</TableCell>
                  <TableCell>
                    <Badge className={cn(badgeVariants({ variant: statusVariant[est.status] }), 'whitespace-nowrap')}>
                      {est.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    {est.value.toLocaleString('pt-BR', {
                      style: 'currency',
                      currency: 'BRL',
                    })}
                  </TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button aria-haspopup="true" size="icon" variant="ghost">
                          <MoreHorizontal className="h-4 w-4" />
                          <span className="sr-only">Toggle menu</span>
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Ações</DropdownMenuLabel>
                        <DropdownMenuSub>
                          <DropdownMenuSubTrigger>
                            Alterar Status
                          </DropdownMenuSubTrigger>
                          <DropdownMenuSubContent>
                            <DropdownMenuItem
                              onSelect={() => handleStatusChange(est, 'Aprovado')}
                            >
                              Aprovado
                            </DropdownMenuItem>
                            <DropdownMenuItem
                              onSelect={() => handleStatusChange(est, 'Em análise')}
                            >
                              Em análise
                            </DropdownMenuItem>
                            <DropdownMenuItem
                              onSelect={() => handleStatusChange(est, 'Recusado')}
                            >
                              Recusado
                            </DropdownMenuItem>
                          </DropdownMenuSubContent>
                        </DropdownMenuSub>
                        <DropdownMenuItem onSelect={() => handleEdit(est)}>
                          Editar
                        </DropdownMenuItem>
                        <DropdownMenuItem onSelect={() => handleDelete(est)}>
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
          itemName={estimateToDelete.service}
        />
      )}
    </>
  );
}
