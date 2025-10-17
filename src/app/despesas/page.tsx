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

type ExpenseStatus = 'Pago' | 'Vencido';

const statusVariant: Record<
  ExpenseStatus,
  'success' | 'destructive'
> = {
  Pago: 'success',
  Vencido: 'destructive',
};


// Mock data - replace with your actual data fetching
const expenses = [
    { id: 'DESP-001', status: 'Pago' as ExpenseStatus, description: 'Compra de cera automotiva', category: 'Produtos', date: '2024-07-28', value: 150.75 },
    { id: 'DESP-002', status: 'Vencido' as ExpenseStatus, description: 'Conta de luz', category: 'Contas Fixas', date: '2024-07-25', value: 320.50 },
    { id: 'DESP-003', status: 'Pago' as ExpenseStatus, description: 'Manutenção do compressor', category: 'Manutenção', date: '2024-07-22', value: 450.00 },
];

export default function DespesasPage() {
    const [_, setForceRender] = useState(0);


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
          <Button onClick={() => alert('Abrir dialog de nova despesa')}>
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
                <TableHead>Data</TableHead>
                <TableHead className="text-right">Valor</TableHead>
                <TableHead>
                  <span className="sr-only">Ações</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {expenses
                .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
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
                      {new Date(expense.date).toLocaleDateString('pt-BR', {timeZone: 'UTC'})}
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
                          <DropdownMenuItem onSelect={() => alert(`Editar ${expense.id}`)}>
                            Editar
                          </DropdownMenuItem>
                          <DropdownMenuItem onSelect={() => alert(`Excluir ${expense.id}`)} className="text-destructive">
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
    </>
  );
}
