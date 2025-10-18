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
import { MoreHorizontal, PlusCircle, CheckCircle, AlertTriangle, DollarSign, CreditCard, Clock, Calendar, Filter } from 'lucide-react';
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
import { AddExpenseDialog } from './add-expense-dialog';
import { EditExpenseDialog } from './edit-expense-dialog';
import { DeleteConfirmationDialog } from './delete-confirmation-dialog';
import { isWithinInterval, subDays, format, startOfDay, endOfDay, addDays } from 'date-fns';
import { DateRange } from 'react-day-picker';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar as CalendarIcon } from 'lucide-react';
import { Calendar as CalendarComponent } from '@/components/ui/calendar';


const statusVariant: Record<ExpenseStatus, 'success' | 'destructive' | 'warning'> = {
  Pago: 'success',
  Vencido: 'destructive',
  Pendente: 'warning',
};

// Mock data - replace with your actual data fetching
const initialExpenses: Expense[] = [
  {
    id: 'DESP-001',
    status: 'Pago',
    description: 'Compra de cera automotiva',
    category: 'Produtos',
    date: '2024-07-28',
    value: 150.75,
  },
  {
    id: 'DESP-002',
    status: 'Vencido',
    description: 'Conta de luz',
    category: 'Contas Fixas',
    date: '2024-07-25',
    value: 320.5,
  },
  {
    id: 'DESP-003',
    status: 'Pago',
    description: 'Manutenção do compressor',
    category: 'Manutenção',
    date: '2024-07-22',
    value: 450.0,
  },
  {
    id: 'DESP-004',
    status: 'Pendente',
    description: 'Aluguel',
    category: 'Contas Fixas',
    date: new Date(new Date().getFullYear(), new Date().getMonth() + 1, 5).toISOString().split('T')[0],
    value: 1500,
  },
  {
    id: 'DESP-005',
    status: 'Pendente',
    description: 'Internet',
    category: 'Contas Fixas',
    date: new Date(new Date().getFullYear(), new Date().getMonth(), 28).toISOString().split('T')[0],
    value: 99.90,
  },
];

export default function DespesasPage() {
  const [expenses, setExpenses] = useState<Expense[]>(initialExpenses);
  const [expenseToEdit, setExpenseToEdit] = useState<Expense | undefined>(
    undefined
  );
  const [expenseToDelete, setExpenseToDelete] = useState<Expense | undefined>(
    undefined
  );
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [dateFilter, setDateFilter] = useState<string>('all');
  const [dateRange, setDateRange] = useState<DateRange | undefined>(undefined);

  const handleEdit = (expense: Expense) => {
    setExpenseToEdit(expense);
  };

  const handleCloseEdit = () => {
    setExpenseToEdit(undefined);
  };

  const handleSaveEdit = (updatedExpense: Expense) => {
    setExpenses((prev) =>
      prev.map((e) => (e.id === updatedExpense.id ? updatedExpense : e))
    );
    handleCloseEdit();
  };

  const handleSaveNew = (newExpense: Omit<Expense, 'id'>) => {
    const newId = `DESP-${String(expenses.length + 1).padStart(3, '0')}`;
    setExpenses((prev) => [{ id: newId, ...newExpense }, ...prev]);
    setIsAddDialogOpen(false);
  };

  const handleDelete = (expense: Expense) => {
    setExpenseToDelete(expense);
  };

  const handleConfirmDelete = () => {
    if (!expenseToDelete) return;
    setExpenses((prev) => prev.filter((e) => e.id !== expenseToDelete.id));
    setExpenseToDelete(undefined);
  };
  
  const filteredExpenses = expenses.filter(expense => {
    const expenseDate = new Date(expense.date + 'T00:00:00'); // Ensure date is parsed correctly in local timezone
    
    // Date Range filter from calendar takes precedence
    if (dateRange && dateRange.from) {
      const from = startOfDay(dateRange.from);
      const to = dateRange.to ? endOfDay(dateRange.to) : endOfDay(dateRange.from);
      return isWithinInterval(expenseDate, { start: from, end: to });
    }
    
    // Fallback to dropdown filter if no date range is selected from calendar
    if (dateFilter === 'all') {
      return true;
    }
    
    const now = new Date();
    
    if (dateFilter.startsWith('next_')) {
      const days = parseInt(dateFilter.split('_')[1], 10);
      const endDate = endOfDay(addDays(now, days));
      return isWithinInterval(expenseDate, { start: startOfDay(now), end: endDate });
    } else {
      const days = parseInt(dateFilter, 10);
      const startDate = startOfDay(subDays(now, days));
      return isWithinInterval(expenseDate, { start: startDate, end: endOfDay(now) });
    }
  });


  const paidCount = filteredExpenses.filter((e) => e.status === 'Pago').length;
  const overdueCount = filteredExpenses.filter((e) => e.status === 'Vencido').length;
  const pendingCount = filteredExpenses.filter((e) => e.status === 'Pendente').length;

  const expensesPaidValue = filteredExpenses
    .filter((e) => e.status === 'Pago')
    .reduce((sum, e) => sum + e.value, 0);

  const expensesOverdueValue = filteredExpenses
    .filter((e) => e.status === 'Vencido')
    .reduce((sum, e) => sum + e.value, 0);

  const expensesPendingValue = filteredExpenses
    .filter((e) => e.status === 'Pendente')
    .reduce((sum, e) => sum + e.value, 0);


  return (
    <div className="space-y-6">
       <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
            <CreditCard className="h-8 w-8 text-primary drop-shadow-[0_0_0.3rem_hsl(var(--primary))]" />
            <div>
              <h1 className="text-3xl font-bold tracking-tight">Despesas / Gastos</h1>
              <p className="text-muted-foreground">
                Gerencie todas as suas despesas aqui.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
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
                <DropdownMenuCheckboxItem checked={dateFilter === 'all' && !dateRange} onSelect={() => {setDateFilter('all'); setDateRange(undefined)}}>Tudo</DropdownMenuCheckboxItem>
                <DropdownMenuSeparator />
                <DropdownMenuLabel>Próximos</DropdownMenuLabel>
                <DropdownMenuCheckboxItem checked={dateFilter === 'next_7'} onSelect={() => {setDateFilter('next_7'); setDateRange(undefined)}}>Próximos 7 dias</DropdownMenuCheckboxItem>
                <DropdownMenuCheckboxItem checked={dateFilter === 'next_15'} onSelect={() => {setDateFilter('next_15'); setDateRange(undefined)}}>Próximos 15 dias</DropdownMenuCheckboxItem>
                <DropdownMenuCheckboxItem checked={dateFilter === 'next_30'} onSelect={() => {setDateFilter('next_30'); setDateRange(undefined)}}>Próximos 30 dias</DropdownMenuCheckboxItem>
                <DropdownMenuSeparator />
                <DropdownMenuLabel>Últimos</DropdownMenuLabel>
                <DropdownMenuCheckboxItem checked={dateFilter === '7'} onSelect={() => {setDateFilter('7'); setDateRange(undefined)}}>Últimos 7 dias</DropdownMenuCheckboxItem>
                <DropdownMenuCheckboxItem checked={dateFilter === '15'} onSelect={() => {setDateFilter('15'); setDateRange(undefined)}}>Últimos 15 dias</DropdownMenuCheckboxItem>
                <DropdownMenuCheckboxItem checked={dateFilter === '30'} onSelect={() => {setDateFilter('30'); setDateRange(undefined)}}>Últimos 30 dias</DropdownMenuCheckboxItem>
              </DropdownMenuContent>
            </DropdownMenu>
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
                  onClick={() => setDateFilter('all')}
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
                <CalendarComponent
                  initialFocus
                  mode="range"
                  defaultMonth={dateRange?.from}
                  selected={dateRange}
                  onSelect={setDateRange}
                  numberOfMonths={2}
                />
              </PopoverContent>
            </Popover>
            <Button onClick={() => setIsAddDialogOpen(true)}>
              <PlusCircle className="mr-2 h-4 w-4" />
              Nova Despesa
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
              Despesas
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
             Despesas
              <br />
             Pagas
            </CardTitle>
            <DollarSign className="h-6 w-6 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {expensesPaidValue.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Despesas
              <br />
              Vencidas
            </CardTitle>
            <DollarSign className="h-6 w-6 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {expensesOverdueValue.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Despesas
              <br />
              Pendentes
            </CardTitle>
            <DollarSign className="h-6 w-6 text-yellow-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {expensesPendingValue.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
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
              {filteredExpenses
                .sort(
                  (a, b) =>
                    new Date(b.date).getTime() - new Date(a.date).getTime()
                )
                .map((expense) => (
                  <TableRow key={expense.id}>
                    <TableCell>
                      <Badge
                        className={cn(
                          badgeVariants({ variant: statusVariant[expense.status] }),
                          'whitespace-nowrap'
                        )}
                      >
                        {expense.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="font-medium">
                      {expense.description}
                    </TableCell>
                    <TableCell>{expense.category}</TableCell>
                    <TableCell>
                      {new Date(expense.date).toLocaleDateString('pt-BR', {
                        timeZone: 'UTC',
                      })}
                    </TableCell>
                    <TableCell className="text-right">
                      {expense.value.toLocaleString('pt-BR', {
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
                          <DropdownMenuItem onSelect={() => handleEdit(expense)}>
                            Editar
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            onSelect={() => handleDelete(expense)}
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

      <AddExpenseDialog
        isOpen={isAddDialogOpen}
        onSave={handleSaveNew}
        onClose={() => setIsAddDialogOpen(false)}
      />

      {expenseToEdit && (
        <EditExpenseDialog
          expense={expenseToEdit}
          onSave={handleSaveEdit}
          onClose={handleCloseEdit}
        />
      )}

      {expenseToDelete && (
        <DeleteConfirmationDialog
          isOpen={!!expenseToDelete}
          onConfirm={handleConfirmDelete}
          onCancel={() => setExpenseToDelete(undefined)}
          itemName={expenseToDelete.description}
        />
      )}
    </div>
  );

    
    
    