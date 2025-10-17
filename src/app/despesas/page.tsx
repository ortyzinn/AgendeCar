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

const statusVariant: Record<ExpenseStatus, 'success' | 'destructive'> = {
  Pago: 'success',
  Vencido: 'destructive',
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

  return (
    <>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Despesas / Gastos</CardTitle>
            <CardDescription>
              Gerencie todas as suas despesas aqui.
            </CardDescription>
          </div>
          <Button onClick={() => setIsAddDialogOpen(true)}>
            <PlusCircle className="mr-2 h-4 w-4" />
            Nova Despesa
          </Button>
        </CardHeader>
        <CardContent>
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
    </>
  );
}
