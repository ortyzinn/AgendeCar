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
import { MoreHorizontal, PlusCircle } from 'lucide-react';
import { appointments } from '@/lib/data';
import type { AppointmentStatus } from '@/lib/types';
import { cn } from '@/lib/utils';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

const statusVariant: Record<
  AppointmentStatus,
  'default' | 'secondary' | 'outline' | 'destructive' | 'success' | 'warning'
> = {
  Aguardando: 'destructive',
  'Em Andamento': 'warning',
  Finalizado: 'success',
};

export default function AgendamentosPage() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle>Agendamentos</CardTitle>
          <CardDescription>
            Gerencie todos os seus agendamentos aqui.
          </CardDescription>
        </div>
        <Button>
          <PlusCircle className="mr-2 h-4 w-4" />
          Novo Agendamento
        </Button>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Cliente</TableHead>
              <TableHead>Serviço</TableHead>
              <TableHead>Veículo</TableHead>
              <TableHead>Data</TableHead>
              <TableHead>Hora</TableHead>
              <TableHead>Profissional</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>
                <span className="sr-only">Ações</span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {appointments
              .sort((a, b) => b.dateTime.getTime() - a.dateTime.getTime())
              .map((app) => (
                <TableRow key={app.id}>
                  <TableCell className="font-medium">{app.clientName}</TableCell>
                  <TableCell>{app.service}</TableCell>
                  <TableCell>{app.vehicle}</TableCell>
                  <TableCell>
                    {app.dateTime.toLocaleDateString('pt-BR', {
                      dateStyle: 'short',
                    })}
                  </TableCell>
                  <TableCell>
                    {app.dateTime.toLocaleTimeString('pt-BR', {
                      timeStyle: 'short',
                    })}
                  </TableCell>
                  <TableCell>{app.professional}</TableCell>
                  <TableCell>
                    <Badge
                      className={cn(
                        badgeVariants({ variant: statusVariant[app.status] }),
                        'whitespace-nowrap'
                      )}
                    >
                      {app.status}
                    </Badge>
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
                        <DropdownMenuItem>Editar</DropdownMenuItem>
                        <DropdownMenuItem>Excluir</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}