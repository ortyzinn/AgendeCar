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
import { PlusCircle, MoreHorizontal, FileText, Calendar as CalendarIcon } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { estimates, appointments, completedJobs } from '@/lib/data';
import type { Estimate } from '@/lib/types';
import { useState } from 'react';
import { AddEstimateDialog } from './add-estimate-dialog';
import { EditEstimateDialog } from './edit-estimate-dialog';
import { DeleteConfirmationDialog } from './delete-confirmation-dialog';
import { useToast } from '@/hooks/use-toast';
import { EstimatesChart } from './estimates-chart';
import { DateRange } from 'react-day-picker';
import { format, isWithinInterval } from 'date-fns';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { cn } from '@/lib/utils';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';


export default function OrcamentosPage() {
  const [estimateToEdit, setEstimateToEdit] = useState<Estimate | undefined>(
    undefined
  );
  const [estimateToDelete, setEstimateToDelete] = useState<
    Estimate | undefined
  >(undefined);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [_, setForceRender] = useState(0);
  const [dateRange, setDateRange] = useState<DateRange | undefined>(undefined);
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
      plate: estimate.plate,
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
  
  const filteredEstimates = estimates
    .filter((est) => {
      if (!dateRange || !dateRange.from) return true;
      const to = dateRange.to || dateRange.from; // If only one day is selected, use it for both start and end
      return isWithinInterval(est.dateTime, { start: dateRange.from, end: to });
    });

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

      <EstimatesChart estimates={filteredEstimates} />

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
           <CardTitle>Todos os Orçamentos</CardTitle>
           <div className="flex items-center gap-2">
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
            <Button onClick={() => setIsAddDialogOpen(true)} size="sm">
              <PlusCircle className="mr-2 h-4 w-4" />
              Novo Orçamento
            </Button>
          </div>
        </CardHeader>
        <CardContent className="pt-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Cliente</TableHead>
                <TableHead>Veículo</TableHead>
                <TableHead>Placa</TableHead>
                <TableHead>Serviços</TableHead>
                <TableHead>Data e Hora</TableHead>
                <TableHead>Tempo Estimado</TableHead>
                <TableHead>Profissional</TableHead>
                <TableHead className="text-right">Valor</TableHead>
                <TableHead>
                  <span className="sr-only">Ações</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredEstimates.map((est) => (
                <TableRow key={est.id}>
                  <TableCell className="font-medium">
                    <div className="flex items-center gap-3">
                      <Avatar className="h-9 w-9">
                        <AvatarFallback className="bg-primary text-primary-foreground">
                          {getInitials(est.clientName)}
                        </AvatarFallback>
                      </Avatar>
                      <span>{est.clientName}</span>
                    </div>
                  </TableCell>
                  <TableCell>{est.vehicle}</TableCell>
                  <TableCell>{est.plate}</TableCell>
                  <TableCell>{est.services.join(', ')}</TableCell>
                  <TableCell>
                    {est.dateTime.toLocaleString('pt-BR', {
                      dateStyle: 'short',
                      timeStyle: 'short',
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
