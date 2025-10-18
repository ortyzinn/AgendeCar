
'use client';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogClose,
} from '@/components/ui/dialog';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import type { Client } from '@/lib/types';
import { PlusCircle, Trash } from 'lucide-react';

const vehicleSchema = z.object({
  model: z.string().min(1, 'Modelo é obrigatório.'),
  plate: z.string().min(1, 'Placa é obrigatória.'),
});

const formSchema = z.object({
  name: z.string().min(1, 'Nome é obrigatório.'),
  phone: z.string().min(1, 'Telefone é obrigatório.'),
  email: z.string().email('Email inválido.'),
  vehicles: z.array(vehicleSchema).min(1, 'Adicione pelo menos um veículo.'),
});

type NewClientFormValues = z.infer<typeof formSchema>;

interface AddClientDialogProps {
  isOpen: boolean;
  onSave: (newClient: Omit<Client, 'id'>) => void;
  onClose: () => void;
}

export function AddClientDialog({
  isOpen,
  onSave,
  onClose,
}: AddClientDialogProps) {
  const form = useForm<NewClientFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      phone: '',
      email: '',
      vehicles: [{ model: '', plate: '' }],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: 'vehicles',
  });

  const onSubmit = (values: NewClientFormValues) => {
    onSave(values);
    form.reset();
  };

  const handleClose = () => {
    form.reset();
    onClose();
  }

  return (
    <Dialog open={isOpen} onOpenChange={(isOpen) => !isOpen && handleClose()}>
      <DialogContent className="sm:max-w-[525px]">
        <DialogHeader>
          <DialogTitle>Novo Cliente</DialogTitle>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Nome</FormLabel>
                  <FormControl>
                    <Input {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="phone"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Telefone</FormLabel>
                  <FormControl>
                    <Input {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email</FormLabel>
                  <FormControl>
                    <Input type="email" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div>
              <FormLabel>Veículos</FormLabel>
              <div className="space-y-4 pt-2">
                {fields.map((field, index) => (
                  <div key={field.id} className="flex gap-2 items-end">
                    <FormField
                      control={form.control}
                      name={`vehicles.${index}.model`}
                      render={({ field }) => (
                        <FormItem className="flex-1">
                          <FormLabel
                            className={index > 0 ? 'sr-only' : ''}
                          >
                            Veículo
                          </FormLabel>
                          <FormControl>
                            <Input {...field} placeholder="Modelo" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name={`vehicles.${index}.plate`}
                      render={({ field }) => (
                        <FormItem className="flex-1">
                          <FormLabel
                            className={index > 0 ? 'sr-only' : ''}
                          >
                            Placa
                          </FormLabel>
                          <FormControl>
                            <Input {...field} placeholder="Placa" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                     <Button
                        type="button"
                        variant="destructive"
                        size="icon"
                        onClick={() => remove(index)}
                        disabled={fields.length === 1}
                      >
                        <Trash className="h-4 w-4" />
                      </Button>
                  </div>
                ))}
              </div>
               <Button
                type="button"
                variant="outline"
                size="sm"
                className="mt-2"
                onClick={() => append({ model: '', plate: '' })}
              >
                <PlusCircle className="mr-2 h-4 w-4" />
                Adicionar outro veículo
              </Button>
               <FormField
                  control={form.control}
                  name="vehicles"
                  render={() => (
                     <FormItem>
                       <FormMessage />
                    </FormItem>
                  )}
                />
            </div>

            <DialogFooter>
              <DialogClose asChild>
                <Button type="button" variant="secondary" onClick={handleClose}>
                  Cancelar
                </Button>
              </DialogClose>
              <Button type="submit">Adicionar Cliente</Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
