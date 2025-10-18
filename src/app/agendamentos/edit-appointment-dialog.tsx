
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
import { useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import type { Appointment } from '@/lib/types';
import { employees, services } from '@/lib/data';
import { format, isAfter } from 'date-fns';
import { Checkbox } from '@/components/ui/checkbox';
import { useEffect } from 'react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { formatTime, parseTime } from '@/lib/utils';

const formSchema = z
  .object({
    clientName: z.string().min(1, 'Nome do cliente é obrigatório.'),
    services: z.array(z.string()).min(1, 'Selecione pelo menos um serviço.'),
    vehicle: z.string().min(1, 'Veículo é obrigatório.'),
    date: z.string().min(1, 'Data é obrigatória.'),
    time: z.string().min(1, 'Hora é obrigatória.'),
    professional: z.string().min(1, 'Profissional é obrigatório.'),
    status: z.enum(['Aguardando', 'Em Andamento', 'Finalizado']),
    value: z.coerce.number().min(0, 'O valor deve ser positivo.'),
    estimatedTime: z.string().optional(),
  })
  .refine(
    (data) => {
      // This validation is now primarily for immediate user feedback.
      // The more robust availability check is handled on the page level.
      try {
        const [year, month, day] = data.date.split('-').map(Number);
        const [hours, minutes] = data.time.split(':').map(Number);
        const selectedDateTime = new Date(year, month - 1, day, hours, minutes);
        return isAfter(selectedDateTime, new Date());
      } catch {
        return false;
      }
    },
    {
      message: 'A data e hora do agendamento devem ser no futuro.',
      path: ['time'],
    }
  );

type EditAppointmentFormValues = z.infer<typeof formSchema>;

interface EditAppointmentDialogProps {
  appointment: Appointment;
  onSave: (updatedAppointment: Appointment) => void;
  onClose: () => void;
}

export function EditAppointmentDialog({
  appointment,
  onSave,
  onClose,
}: EditAppointmentDialogProps) {
  const totalMinutes = appointment.services.reduce((acc, serviceName) => {
    const service = services.find((s) => s.name === serviceName);
    return acc + (service ? parseTime(service.averageTime) : 0);
  }, 0);

  const form = useForm<EditAppointmentFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      clientName: appointment.clientName,
      services: appointment.services,
      vehicle: appointment.vehicle,
      date: format(appointment.dateTime, 'yyyy-MM-dd'),
      time: format(appointment.dateTime, 'HH:mm'),
      professional: appointment.professional,
      status: appointment.status,
      value: appointment.value,
      estimatedTime: formatTime(totalMinutes),
    },
  });

  const selectedServices = useWatch({
    control: form.control,
    name: 'services',
  });

  useEffect(() => {
    if (selectedServices) {
      const totalValue = selectedServices.reduce((acc, serviceName) => {
        const service = services.find((s) => s.name === serviceName);
        return acc + (service?.value || 0);
      }, 0);
      form.setValue('value', totalValue);

      const totalMinutes = selectedServices.reduce((acc, serviceName) => {
        const service = services.find((s) => s.name === serviceName);
        return acc + (service ? parseTime(service.averageTime) : 0);
      }, 0);
      form.setValue('estimatedTime', formatTime(totalMinutes));
    }
  }, [selectedServices, form]);

  const onSubmit = (values: EditAppointmentFormValues) => {
    const [year, month, day] = values.date.split('-').map(Number);
    const [hours, minutes] = values.time.split(':').map(Number);

    const updatedAppointment: Appointment = {
      ...appointment,
      ...values,
      dateTime: new Date(year, month - 1, day, hours, minutes),
    };
    onSave(updatedAppointment);
  };

  return (
    <Dialog open={!!appointment} onOpenChange={(isOpen) => !isOpen && onClose()}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Editar Agendamento</DialogTitle>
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
              name="services"
              render={() => (
                <FormItem>
                  <FormLabel>Serviços</FormLabel>
                  <ScrollArea className="h-32 w-full rounded-md border p-4">
                    <div className="space-y-2">
                      {services.map((service) => (
                        <FormField
                          key={service.id}
                          control={form.control}
                          name="services"
                          render={({ field }) => {
                            return (
                              <FormItem
                                key={service.id}
                                className="flex flex-row items-start space-x-3 space-y-0"
                              >
                                <FormControl>
                                  <Checkbox
                                    checked={field.value?.includes(
                                      service.name
                                    )}
                                    onCheckedChange={(checked) => {
                                      return checked
                                        ? field.onChange([
                                            ...(field.value || []),
                                            service.name,
                                          ])
                                        : field.onChange(
                                            field.value?.filter(
                                              (value) => value !== service.name
                                            )
                                          );
                                    }}
                                  />
                                </FormControl>
                                <FormLabel className="font-normal">
                                  {service.name}
                                </FormLabel>
                              </FormItem>
                            );
                          }}
                        />
                      ))}
                    </div>
                  </ScrollArea>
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

            <div className="grid grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="date"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Data</FormLabel>
                    <FormControl>
                      <Input
                        type="date"
                        {...field}
                        min={new Date().toISOString().split('T')[0]}
                      />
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

            <div className="grid grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="value"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Valor</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        {...field}
                        readOnly
                        className="bg-muted"
                      />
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
                    <FormLabel>Tempo Estimado</FormLabel>
                    <FormControl>
                      <Input {...field} readOnly className="bg-muted" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <FormField
              control={form.control}
              name="professional"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Profissional</FormLabel>
                  <Select
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                  >
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Selecione um profissional" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {employees.map((employee) => (
                        <SelectItem key={employee.id} value={employee.name}>
                          {employee.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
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
                      <SelectItem value="Aguardando">
                        <div className="flex items-center gap-2">
                          <div className="h-2 w-2 rounded-full bg-red-500" />
                          Aguardando
                        </div>
                      </SelectItem>
                      <SelectItem value="Em Andamento">
                        <div className="flex items-center gap-2">
                          <div className="h-2 w-2 rounded-full bg-yellow-500" />
                          Em Andamento
                        </div>
                      </SelectItem>
                      <SelectItem value="Finalizado">
                        <div className="flex items-center gap-2">
                          <div className="h-2 w-2 rounded-full bg-green-500" />
                          Finalizado
                        </div>
                      </SelectItem>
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

    