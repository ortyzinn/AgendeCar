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
import { FileDown, Filter, CheckCircle } from 'lucide-react';
import { appointments } from '@/lib/data';
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

export default function ServicosConcluidosPage() {
  const completedJobs = appointments
    .filter((app) => app.status === 'Finalizado')
    .map((app) => ({
      id: app.id.replace('APP', 'JOB'),
      clientName: app.clientName,
      vehicle: app.vehicle,
      service: app.services.join(', '),
      value: app.value,
      deliveryDate: app.dateTime,
      professional: app.professional,
    }));

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div className="flex items-center gap-4">
          <CheckCircle className="h-8 w-8 text-primary drop-shadow-[0_0_0.3rem_hsl(var(--primary))]" />
          <div>
            <CardTitle>Serviços Concluídos</CardTitle>
            <CardDescription>
              Histórico de todos os serviços finalizados.
            </CardDescription>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm" className="h-8 gap-1">
                <Filter className="h-3.5 w-3.5" />
                <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
                  Filtrar
                </span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>Filtrar por</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuCheckboxItem checked>Mês</DropdownMenuCheckboxItem>
              <DropdownMenuCheckboxItem>Tipo de Serviço</DropdownMenuCheckboxItem>
              <DropdownMenuCheckboxItem>Profissional</DropdownMenuCheckboxItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <Button size="sm" variant="outline" className="h-8 gap-1">
            <FileDown className="h-3.5 w-3.5" />
            <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
              Gerar PDF
            </span>
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Cliente</TableHead>
              <TableHead>Serviço</TableHead>
              <TableHead>Profissional</TableHead>
              <TableHead>Data de Entrega</TableHead>
              <TableHead className="text-right">Valor</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {completedJobs
              .sort((a, b) => b.deliveryDate.getTime() - a.deliveryDate.getTime())
              .map((job) => (
                <TableRow key={job.id}>
                  <TableCell className="font-medium">{job.clientName}</TableCell>
                  <TableCell>{job.service}</TableCell>
                  <TableCell>{job.professional}</TableCell>
                  <TableCell>
                    {job.deliveryDate.toLocaleDateString('pt-BR')}
                  </TableCell>
                  <TableCell className="text-right">
                    {job.value.toLocaleString('pt-BR', {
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
  );
}
