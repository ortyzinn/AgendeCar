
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
import { MoreHorizontal, PlusCircle, CheckCircle, AlertTriangle, DollarSign, CreditCard, Clock, Calendar as CalendarIcon, Filter } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
  DropdownMenuCheckboxItem,
  DropdownMenuSeparator,
} from '@/components/ui/dropdown-menu';
import { useState } from 'react';
import { Badge, badgeVariants } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import type { Expense, ExpenseStatus } from '@/lib/types';
import { AddBillDialog } from './add-bill-dialog';
import { EditBillDialog } from './edit-bill-dialog';
import { DeleteConfirmationDialog } from './delete-confirmation-dialog';
import { DateRange } from 'react-day-picker';
import { format, isWithinInterval, addDays, subDays, startOfDay, endOfDay } from 'date-fns';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';


const statusVariant: Record<ExpenseStatus, 'success' | 'destructive' | 'warning'> = {
  Pago: 'success',
  Vencido: 'destructive',
  Pendente: 'warning',
};

// Mock data - moved outside the component to prevent re-initialization on every render
const initialBills: Expense[] = [
  {
    id: 'BILL-001',
    status: 'Pago',
    description: 'Compra de cera automotiva',
    category: 'Produtos',
    date: '2024-07-28',
    value: 150.75,
  },
  {
    id: 'BILL-002',
    status: 'Vencido',
    description: 'Conta de luz',
    category: 'Contas Fixas',
    date: '2024-07-25',
    value: 320.5,
  },
  {
    id: 'BILL-003',
    status: 'Pago',
    description: 'Manutenção do compressor',
    category: 'Manutenção',
    date: '2024-07-22',
    value: 450.0,
  },
  {
    id: 'BILL-004',
    status: 'Pendente',
    description: 'Aluguel',
    category: 'Contas Fixas',
    date: new Date(new Date().getFullYear(), new Date().getMonth() + 1, 5).toISOString().split('T')[0],
    value: 1500,
  },
  {
    id: 'BILL-005',
    status: 'Pendente',
    description: 'Internet',
    category: 'Contas Fixas',
    date: new Date(new Date().getFullYear(), new Date().getMonth(), 28).toISOString().split('T')[0],
    value: 99.90,
  },
];

export default function ContasAPagarPage() {
  const [bills, setBills] = useState<Expense[]>(initialBills);
  const [billToEdit, setBillToEdit] = useState<Expense | undefined>(
    undefined
  );
  const [billToDelete, setBillToDelete] = useState<Expense | undefined>(
    undefined
  );
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [dateRange, setDateRange] = useState<DateRange | undefined>(undefined);
  const [periodFilter, setPeriodFilter] = useState('all');

  const handleEdit = (bill: Expense) => {
    setBillToEdit(bill);
  };

  const handleCloseEdit = () => {
    setBillToEdit(undefined);
  };

  const handleSaveEdit = (updatedBill: Expense) => {
    setBills((prev) =>
      prev.map((e) => (e.id === updatedBill.id ? updatedBill : e))
    );
    handleCloseEdit();
  };

  const handleSaveNew = (newBill: Omit<Expense, 'id'>) => {
    const newId = `BILL-${String(bills.length + 1).padStart(3, '0')}`;
    setBills((prev) => [{ id: newId, ...newBill }, ...prev]);
    setIsAddDialogOpen(false);
  };

  const handleDelete = (bill: Expense) => {
    setBillToDelete(bill);
  };

  const handleConfirmDelete = () => {
    if (!billToDelete) return;
    setBills((prev) => prev.filter((e) => e.id !== billToDelete.id));
    setBillToDelete(undefined);
  };

  const handlePeriodFilterChange = (period: string) => {
    setPeriodFilter(period);
    const now = new Date();
    let from: Date | undefined;
    let to: Date | undefined;

    switch (period) {
      case 'last7':
        from = startOfDay(subDays(now, 6));
        to = endOfDay(now);
        break;
      case 'last15':
        from = startOfDay(subDays(now, 14));
        to = endOfDay(now);
        break;
      case 'last30':
        from = startOfDay(subDays(now, 29));
        to = endOfDay(now);
        break;
      case 'next7':
        from = startOfDay(now);
        to = endOfDay(addDays(now, 6));
        break;
      case 'next15':
        from = startOfDay(now);
        to = endOfDay(addDays(now, 14));
        break;
      case 'next30':
        from = startOfDay(now);
        to = endOfDay(addDays(now, 29));
        break;
      default:
        from = undefined;
        to = undefined;
        break;
    }
    setDateRange({ from, to });
  };

  const filteredBills = bills.filter((bill) => {
    if (!dateRange || (!dateRange.from && !dateRange.to)) return true;
    const billDate = new Date(bill.date + 'T00:00:00'); // Adjust for timezone
    const { from, to } = dateRange;
    if (from && to) {
      return isWithinInterval(billDate, { start: startOfDay(from), end: endOfDay(to) });
    }
    if (from) {
      return isWithinInterval(billDate, { start: startOfDay(from), end: endOfDay(from) });
    }
    return true;
  });
  
  const paidCount = filteredBills.filter((e) => e.status === 'Pago').length;
  const overdueCount = filteredBills.filter((e) => e.status === 'Vencido').length;
  const pendingCount = filteredBills.filter((e) => e.status === 'Pendente').length;

  const billsPaidValue = filteredBills
    .filter((e) => e.status === 'Pago')
    .reduce((sum, e) => sum + e.value, 0);

  const billsOverdueValue = filteredBills
    .filter((e) => e.status === 'Vencido')
    .reduce((sum, e) => sum + e.value, 0);

  const billsPendingValue = filteredBills
    .filter((e) => e.status === 'Pendente')
    .reduce((sum, e) => sum + e.value, 0);


  return (
    <div className="space-y-6">
       <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
            <CreditCard className="h-8 w-8 text-primary drop-shadow-[0_0_0.3rem_hsl(var(--primary))]" />
            <div>
              <h1 className="text-3xl font-bold tracking-tight">Despesas</h1>
              <p className="text-muted-foreground">
                Gerencie todas as suas contas a pagar aqui.
              </p>
            </div>
          </div>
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
                  onSelect={(range) => {
                    setDateRange(range);
                    setPeriodFilter('custom');
                  }}
                  numberOfMonths={2}
                />
              </PopoverContent>
            </Popover>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="sm" className="h-8 gap-1">
                  <Filter className="h-3.5 w-3.5" />
                  <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
                    Filtrar por Período
                  </span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuLabel>Período</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuCheckboxItem
                  checked={periodFilter === 'all'}
                  onSelect={() => handlePeriodFilterChange('all')}
                >
                  Qualquer data
                </DropdownMenuCheckboxItem>
                <DropdownMenuSeparator />
                <DropdownMenuLabel>Últimos...</DropdownMenuLabel>
                <DropdownMenuCheckboxItem
                  checked={periodFilter === 'last7'}
                  onSelect={() => handlePeriodFilterChange('last7')}
                >
                  7 dias
                </DropdownMenuCheckboxItem>
                <DropdownMenuCheckboxItem
                  checked={periodFilter === 'last15'}
                  onSelect={() => handlePeriodFilterChange('last15')}
                >
                  15 dias
                </DropdownMenuCheckboxItem>
                 <DropdownMenuCheckboxItem
                  checked={periodFilter === 'last30'}
                  onSelect={() => handlePeriodFilterChange('last30')}
                >
                  30 dias
                </DropdownMenuCheckboxItem>
                <DropdownMenuSeparator />
                <DropdownMenuLabel>Próximos...</DropdownMenuLabel>
                 <DropdownMenuCheckboxItem
                  checked={periodFilter === 'next7'}
                  onSelect={() => handlePeriodFilterChange('next7')}
                >
                  7 dias
                </DropdownMenuCheckboxItem>
                 <DropdownMenuCheckboxItem
                  checked={periodFilter === 'next15'}
                  onSelect={() => handlePeriodFilterChange('next15')}
                >
                  15 dias
                </DropdownMenuCheckboxItem>
                 <DropdownMenuCheckboxItem
                  checked={periodFilter === 'next30'}
                  onSelect={() => handlePeriodFilterChange('next30')}
                >
                  30 dias
                </DropdownMenuCheckboxItem>
              </DropdownMenuContent>
            </DropdownMenu>
            <Button onClick={() => setIsAddDialogOpen(true)} size="sm">
              <PlusCircle className="mr-2 h-4 w-4" />
              Nova Conta
            </Button>
          </div>
      </div>

       <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Contas
              <br />
              Pagas
            </CardTitle>
            <CheckCircle className="h-6 w-6 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{paidCount}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Contas
              <br />
              Vencidas
            </CardTitle>
            <AlertTriangle className="h-6 w-6 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{overdueCount}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
             Contas
              <br />
              Pendentes
            </CardTitle>
            <Clock className="h-6 w-6 text-yellow-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{pendingCount}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
             Valor
              <br />
             Pago
            </CardTitle>
            <DollarSign className="h-6 w-6 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {billsPaidValue.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Valor
              <br />
              Vencido
            </CardTitle>
            <DollarSign className="h-6 w-6 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {billsOverdueValue.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Valor
              <br />
              Pendente
            </CardTitle>
            <DollarSign className="h-6 w-6 text-yellow-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {billsPendingValue.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
            </div>
          </CardContent>
        </Card>
      </div>
      <Card>
        <CardContent className="pt-6">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Status</TableHead>
                <TableHead>Descrição</TableHead>
                <TableHead>Categoria</TableHead>
                <TableHead>Data de Vencimento</TableHead>
                <TableHead className="text-right">Valor</TableHead>
                <TableHead>
                  <span className="sr-only">Ações</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredBills
                .sort(
                  (a, b) =>
                    new Date(b.date).getTime() - new Date(a.date).getTime()
                )
                .map((bill) => (
                  <TableRow key={bill.id}>
                    <TableCell>
                      <Badge
                        className={cn(
                          badgeVariants({ variant: statusVariant[bill.status] }),
                          'whitespace-nowrap'
                        )}
                      >
                        {bill.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="font-medium">
                      {bill.description}
                    </TableCell>
                    <TableCell>{bill.category}</TableCell>
                    <TableCell>
                      {new Date(bill.date).toLocaleDateString('pt-BR', {
                        timeZone: 'UTC',
                      })}
                    </TableCell>
                    <TableCell className="text-right">
                      {bill.value.toLocaleString('pt-BR', {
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
                          <DropdownMenuItem onSelect={() => handleEdit(bill)}>
                            Editar
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            onSelect={() => handleDelete(bill)}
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

      <AddBillDialog
        isOpen={isAddDialogOpen}
        onSave={handleSaveNew}
        onClose={() => setIsAddDialogOpen(false)}
      />

      {billToEdit && (
        <EditBillDialog
          expense={billToEdit}
          onSave={handleSaveEdit}
          onClose={handleCloseEdit}
        />
      )}

      {billToDelete && (
        <DeleteConfirmationDialog
          isOpen={!!billToDelete}
          onConfirm={handleConfirmDelete}
          onCancel={() => setBillToDelete(undefined)}
          itemName={billToDelete.description}
        />
      )}
    </div>
  );
}

    