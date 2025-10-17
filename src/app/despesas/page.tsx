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
import { MoreHorizontal, PlusCircle, CheckCircle, AlertTriangle, DollarSign, CalendarDays, CreditCard, Clock } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useState } from 'react';
import { Badge, badgeVariants } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import type { Expense, ExpenseStatus } from '@/lib/types';
import { AddExpenseDialog } from './add-expense-dialog';
import { EditExpenseDialog } from './edit-expense-dialog';
import { DeleteConfirmationDialog } from './delete-confirmation-dialog';
import { isWithinInterval, startOfWeek, endOfWeek, startOfMonth, endOfMonth } from 'date-fns';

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

  const paidCount = expenses.filter((e) => e.status === 'Pago').length;
  const overdueCount = expenses.filter((e) => e.status === 'Vencido').length;
  const pendingCount = expenses.filter((e) => e.status === 'Pendente').length;

  const now = new Date();
  const startOfThisWeek = startOfWeek(now);
  const endOfThisWeek = endOfWeek(now);
  const startOfThisMonth = startOfMonth(now);
  const endOfThisMonth = endOfMonth(now);

  const weeklyExpensesPaid = expenses
    .filter((e) => e.status === 'Pago' && isWithinInterval(new Date(e.date), { start: startOfThisWeek, end: endOfThisWeek }))
    .reduce((sum, e) => sum + e.value, 0);

  const monthlyExpenses = expenses
    .filter((e) => isWithinInterval(new Date(e.date), { start: startOfThisMonth, end: endOfThisMonth }))
    .reduce((sum, e) => sum + e.value, 0);

  const monthlyExpensesPaid = expenses
    .filter((e) => e.status === 'Pago' && isWithinInterval(new Date(e.date), { start: startOfThisMonth, end: endOfThisMonth }))
    .reduce((sum, e) => sum + e.value, 0);

  return (
    <div className="space-y-6">
       <div className="flex flex-row items-center justify-between">
        <div className="flex items-center gap-4">
            <CreditCard className="h-8 w-8 text-primary drop-shadow-[0_0_0.3rem_hsl(var(--primary))]" />
            <div>
              <h1 className="text-3xl font-bold tracking-tight">Despesas / Gastos</h1>
              <p className="text-muted-foreground">
                Gerencie todas as suas despesas aqui.
              </p>
            </div>
          </div>
          <Button onClick={() => setIsAddDialogOpen(true)}>
            <PlusCircle className="mr-2 h-4 w-4" />
            Nova Despesa
          </Button>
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
              Despesas
              <br />
              Pagas
            </CardTitle>
            <CalendarDays className="h-6 w-6 text-purple-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {weeklyExpensesPaid.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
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
            <DollarSign className="h-6 w-6 text-pink-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {monthlyExpenses.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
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
            <DollarSign className="h-6 w-6 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {monthlyExpensesPaid.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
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
              {expenses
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
}
