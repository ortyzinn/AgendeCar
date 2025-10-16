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
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import type { Estimate } from '@/lib/types';
import { format } from 'date-fns';

const formSchema = z.object({
  clientName: z.string().min(1, 'Nome do cliente é obrigatório.'),
  service: z.string().min(1, 'Serviço é obrigatório.'),
  vehicle: z.string().min(1, 'Veículo é obrigatório.'),
  date: z.string().min(1, 'Data é obrigatória.'),
  time: z.string().min(1, 'Hora é obrigatória.'),
  estimatedTime: z.string().min(1, 'Tempo estimado é obrigatório.'),
  value: z.coerce.number().min(0, 'O valor deve ser positivo.'),
});

type EditEstimateFormValues = z.infer<typeof formSchema>;

interface EditEstimateDialogProps {
  estimate: Estimate;
  onSave: (updatedEstimate: Estimate) => void;
  onClose: () => void;
}

export function EditEstimateDialog({
  estimate,
  onSave,
  onClose,
}: EditEstimateDialogProps) {
  const form = useForm<EditEstimateFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      clientName: estimate.clientName,
      service: estimate.service,
      vehicle: estimate.vehicle,
      date: format(estimate.dateTime, 'yyyy-MM-dd'),
      time: format(estimate.dateTime, 'HH:mm'),
      estimatedTime: estimate.estimatedTime,
      value: estimate.value,
    },
  });

  const onSubmit = (values: EditEstimateFormValues) => {
    const [year, month, day] = values.date.split('-').map(Number);
    const [hours, minutes] = values.time.split(':').map(Number);

    const updatedEstimate: Estimate = {
      ...estimate,
      ...values,
      dateTime: new Date(year, month - 1, day, hours, minutes),
    };
    onSave(updatedEstimate);
  };

  return (
    <Dialog open={!!estimate} onOpenChange={(isOpen) => !isOpen && onClose()}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Editar Orçamento</DialogTitle>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
             <FormField
              control={form.control}
              name="clientName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Cliente</FormLabel>
                  <FormControl>
                    <Input {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
             <FormField
              control={form.control}
              name="vehicle"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Veículo</FormLabel>
                  <FormControl>
                    <Input {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="service"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Serviço</FormLabel>
                  <FormControl>
                    <Input {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="grid grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="date"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Data</FormLabel>
                    <FormControl>
                      <Input type="date" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="time"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Hora</FormLabel>
                    <FormControl>
                      <Input type="time" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
             <FormField
              control={form.control}
              name="estimatedTime"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Tempo Estimado (ex: 2 horas)</FormLabel>
                  <FormControl>
                    <Input {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
             <FormField
              control={form.control}
              name="value"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Valor</FormLabel>
                  <FormControl>
                    <Input type="number" step="0.01" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <DialogFooter>
              <DialogClose asChild>
                <Button type="button" variant="secondary">
                  Cancelar
                </Button>
              </DialogClose>
              <Button type="submit">Salvar Alterações</Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
