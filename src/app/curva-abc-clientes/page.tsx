'use client';

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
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
import {
  TrendingUp,
  Filter,
} from 'lucide-react';
import { clients, appointments } from '@/lib/data';
import type { Client } from '@/lib/types';
import { useState, useMemo } from 'react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuCheckboxItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';

type SortOrder = 'desc' | 'asc';

export default function CurvaAbcClientesPage() {
  const [sortOrder, setSortOrder] = useState<SortOrder>('desc');

  const clientSpending = useMemo(() => {
    const spendingMap = new Map<string, { client: Client; totalSpent: number; services: Set<string> }>();

    appointments.forEach((app) => {
      if (app.status === 'Finalizado') {
        const client = clients.find((c) => c.name === app.clientName);
        if (client) {
          if (!spendingMap.has(client.id)) {
            spendingMap.set(client.id, {
              client,
              totalSpent: 0,
              services: new Set(),
            });
          }
          const entry = spendingMap.get(client.id)!;
          entry.totalSpent += app.value;
          app.services.forEach(service => entry.services.add(service));
        }
      }
    });

    return Array.from(spendingMap.values());
  }, []);

  const sortedClients = useMemo(() => {
    return [...clientSpending].sort((a, b) => {
      if (sortOrder === 'desc') {
        return b.totalSpent - a.totalSpent;
      }
      return a.totalSpent - b.totalSpent;
    });
  }, [clientSpending, sortOrder]);
  
  const getInitials = (name: string) => {
    const names = name.split(' ');
    if (names.length > 1) {
      return `${names[0][0]}${names[names.length - 1][0]}`.toUpperCase();
    }
    return name.substring(0, 2).toUpperCase();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <TrendingUp className="h-8 w-8 text-primary drop-shadow-[0_0_0.3rem_hsl(var(--primary))]" />
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Curva ABC de Clientes</h1>
            <p className="text-muted-foreground">
              Analise seus clientes por valor gasto.
            </p>
          </div>
        </div>
      </div>
      <Card>
         <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Ranking de Clientes</CardTitle>
            <CardDescription>
              Clientes classificados pelo total gasto em serviços finalizados.
            </CardDescription>
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm" className="h-8 gap-1">
                <Filter className="h-3.5 w-3.5" />
                <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
                  Ordenar por Valor
                </span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>Ordenar Por</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuCheckboxItem
                checked={sortOrder === 'desc'}
                onSelect={() => setSortOrder('desc')}
              >
                Maior Valor Gasto
              </DropdownMenuCheckboxItem>
              <DropdownMenuCheckboxItem
                checked={sortOrder === 'asc'}
                onSelect={() => setSortOrder('asc')}
              >
                Menor Valor Gasto
              </DropdownMenuCheckboxItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </CardHeader>
        <CardContent className="pt-6">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Posição</TableHead>
                <TableHead>Cliente</TableHead>
                <TableHead>Serviços Realizados</TableHead>
                <TableHead className="text-right">Valor Total Gasto</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {sortedClients.map((item, index) => (
                <TableRow key={item.client.id}>
                   <TableCell className="font-bold">{index + 1}º</TableCell>
                  <TableCell className="font-medium">
                     <div className="flex items-center gap-3">
                      <Avatar className="h-9 w-9">
                        <AvatarFallback className="bg-primary text-primary-foreground">
                          {getInitials(item.client.name)}
                        </AvatarFallback>
                      </Avatar>
                      <span>{item.client.name}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    {Array.from(item.services).join(', ')}
                  </TableCell>
                  <TableCell className="text-right font-medium">
                    {item.totalSpent.toLocaleString('pt-BR', {
                      style: 'currency',
                      currency: 'BRL',
                    })}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
