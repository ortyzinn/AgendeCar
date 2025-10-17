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
import { MoreHorizontal, PlusCircle, Briefcase } from 'lucide-react';
import { employees } from '@/lib/data';
import type { Employee } from '@/lib/types';
import { useState } from 'react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { EditEmployeeDialog } from './edit-employee-dialog';
import { DeleteConfirmationDialog } from './delete-confirmation-dialog';
import { AddEmployeeDialog } from './add-employee-dialog';

export default function FuncionariosPage() {
  const [employeeToEdit, setEmployeeToEdit] = useState<Employee | undefined>(
    undefined
  );
  const [employeeToDelete, setEmployeeToDelete] = useState<
    Employee | undefined
  >(undefined);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [_, setForceRender] = useState(0);

  const handleEdit = (employee: Employee) => {
    setEmployeeToEdit(employee);
  };

  const handleCloseEdit = () => {
    setEmployeeToEdit(undefined);
  };
  
  const handleSaveEdit = (updatedEmployee: Employee) => {
    const index = employees.findIndex((e) => e.id === updatedEmployee.id);
    if (index !== -1) {
      employees[index] = updatedEmployee;
    }
    handleCloseEdit();
    setForceRender(Math.random());
  };

  const handleSaveNew = (newEmployee: Omit<Employee, 'id'>) => {
    const newId = `FUNC-${String(employees.length + 1).padStart(3, '0')}`;
    employees.unshift({ id: newId, ...newEmployee });
    setIsAddDialogOpen(false);
    setForceRender(Math.random());
  };

  const handleDelete = (employee: Employee) => {
    setEmployeeToDelete(employee);
  };

  const handleConfirmDelete = () => {
    if (!employeeToDelete) return;
    const index = employees.findIndex((e) => e.id === employeeToDelete.id);
    if (index !== -1) {
      employees.splice(index, 1);
    }
    setEmployeeToDelete(undefined);
    setForceRender(Math.random());
  };


  return (
    <>
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Briefcase className="h-8 w-8 text-primary drop-shadow-[0_0_0.3rem_hsl(var(--primary))]" />
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Funcionários</h1>
            <p className="text-muted-foreground">
              Gerencie sua equipe de profissionais.
            </p>
          </div>
        </div>
        <Button onClick={() => setIsAddDialogOpen(true)}>
          <PlusCircle className="mr-2 h-4 w-4" />
          Novo Funcionário
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {employees.map((employee) => (
          <Card key={employee.id} className="relative">
             <div className="absolute top-2 right-2">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button aria-haspopup="true" size="icon" variant="ghost">
                      <MoreHorizontal className="h-4 w-4" />
                      <span className="sr-only">Toggle menu</span>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuLabel>Ações</DropdownMenuLabel>
                    <DropdownMenuItem onSelect={() => handleEdit(employee)}>
                      Editar
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      onSelect={() => handleDelete(employee)}
                      className="text-destructive"
                    >
                      Excluir
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            <CardHeader className="items-center pt-8">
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
                <span className="text-xs">CPF: {employee.cpf}</span>
                <span className="text-xs">Idade: {employee.age}</span>
                 <span className="text-xs">Nascimento: {new Date(employee.birthDate).toLocaleDateString('pt-BR', { timeZone: 'UTC'})}</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
     <AddEmployeeDialog
        isOpen={isAddDialogOpen}
        onSave={handleSaveNew}
        onClose={() => setIsAddDialogOpen(false)}
      />
      {employeeToEdit && (
        <EditEmployeeDialog
          employee={employeeToEdit}
          onSave={handleSaveEdit}
          onClose={handleCloseEdit}
        />
      )}
      {employeeToDelete && (
        <DeleteConfirmationDialog
          isOpen={!!employeeToDelete}
          onConfirm={handleConfirmDelete}
          onCancel={() => setEmployeeToDelete(undefined)}
          itemName={employeeToDelete.name}
        />
      )}
    </>
  );
}
