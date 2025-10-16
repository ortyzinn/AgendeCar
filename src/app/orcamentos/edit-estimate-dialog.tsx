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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import type { Estimate, EstimateStatus } from '@/lib/types';

const formSchema = z.object({
  clientName: z.string().min(1, 'Nome do cliente é obrigatório.'),
  service: z.string().min(1, 'Serviço é obrigatório.'),
  vehicle: z.string().min(1, 'Veículo é obrigatório.'),
  estimatedTime: z.string().min(1, 'Tempo estimado é obrigatório.'),
  value: z.coerce.number().min(0, 'O valor deve ser positivo.'),
  status: z.enum(['Aprovado', 'Em análise', 'Recusado']),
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
      estimatedTime: estimate.estimatedTime,
      value: estimate.value,
      status: estimate.status,
    },
  });

  const onSubmit = (values: EditEstimateFormValues) => {
    const updatedEstimate: Estimate = {
      ...estimate,
      ...values,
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
            <FormField
              control={form.control}
              name="status"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Status</FormLabel>
                  <Select
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                  >
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Selecione o status" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                       <SelectItem value="Em análise">Em análise</SelectItem>
                      <SelectItem value="Aprovado">Aprovado</SelectItem>
                      <SelectItem value="Recusado">Recusado</SelectItem>
                    </SelectContent>
                  </Select>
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
