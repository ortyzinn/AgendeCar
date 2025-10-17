'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { PlusCircle } from 'lucide-react';
import { employees } from '@/lib/data';

export default function FuncionariosPage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Funcionários</h1>
          <p className="text-muted-foreground">
            Gerencie sua equipe de profissionais.
          </p>
        </div>
        <Button>
          <PlusCircle className="mr-2 h-4 w-4" />
          Novo Funcionário
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {employees.map((employee) => (
          <Card key={employee.id}>
            <CardHeader className="items-center">
              <Avatar className="h-24 w-24">
                <AvatarImage
                  src={employee.avatarUrl}
                  alt={employee.name}
                  data-ai-hint={employee.imageHint}
                />
                <AvatarFallback>
                  {employee.name.charAt(0)}
                </AvatarFallback>
              </Avatar>
            </CardHeader>
            <CardContent className="text-center">
              <CardTitle className="text-lg">{employee.name}</CardTitle>
              <CardDescription className="text-primary">
                {employee.specialty}
              </CardDescription>
              <div className="mt-4 flex flex-col items-center gap-1 text-sm text-muted-foreground">
                <span>{employee.phone}</span>
                <span>{employee.email}</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
