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
import { Checkbox } from '@/components/ui/checkbox';
import { useEffect, useState } from 'react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { formatTime } from '@/lib/utils';
import { cn } from '@/lib/utils';

const formSchema = z.object({
  clientName: z.string().min(1, 'Nome do cliente é obrigatório.'),
  email: z.string().email('Email inválido.').optional().or(z.literal('')),
  phone: z.string().optional(),
  plate: z.string().optional(),
  vehicle: z.string().min(1, 'Veículo é obrigatório.'),
  services: z.array(z.string()).min(1, 'Selecione pelo menos um serviço.'),
  date: z.string().min(1, 'Data é obrigatória.'),
  time: z.string().min(1, 'Hora é obrigatória.'),
  professional: z.string().min(1, 'Profissional é obrigatório.'),
  status: z.enum(['Aguardando', 'Em Andamento', 'Finalizado']),
  value: z.coerce.number().min(0, 'O valor deve ser positivo.'),
  estimatedTime: z.string().optional(),
});

type NewAppointmentFormValues = z.infer<typeof formSchema>;

interface AddAppointmentDialogProps {
  isOpen: boolean;
  onSave: (newAppointment: Omit<Appointment, 'id'>) => void;
  onClose: () => void;
}

const parseTime = (timeString: string): number => {
  let totalMinutes = 0;
  const hoursMatch = timeString.match(/(\d+)\s*hora/);
  const minutesMatch = timeString.match(/(\d+)\s*min/);
  if (hoursMatch) {
    totalMinutes += parseInt(hoursMatch[1], 10) * 60;
  }
  if (minutesMatch) {
    totalMinutes += parseInt(minutesMatch[1], 10);
  }
  return totalMinutes;
};

export function AddAppointmentDialog({
  isOpen,
  onSave,
  onClose,
}: AddAppointmentDialogProps) {
  const [step, setStep] = useState(1);

  const form = useForm<NewAppointmentFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      clientName: '',
      email: '',
      phone: '',
      plate: '',
      services: [],
      vehicle: '',
      date: '',
      time: '09:00',
      professional: '',
      status: 'Aguardando',
      value: 0,
      estimatedTime: '0 min',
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

  const onSubmit = (values: NewAppointmentFormValues) => {
    const [year, month, day] = values.date.split('-').map(Number);
    const [hours, minutes] = values.time.split(':').map(Number);

    const newAppointment: Omit<Appointment, 'id'> = {
      clientName: values.clientName,
      services: values.services,
      vehicle: values.vehicle,
      plate: values.plate,
      professional: values.professional,
      status: values.status,
      value: values.value,
      dateTime: new Date(year, month - 1, day, hours, minutes),
      estimatedTime: values.estimatedTime,
    };
    onSave(newAppointment);
    form.reset();
    setStep(1);
  };

  const handleNext = async () => {
    const isValid = await form.trigger([
      'clientName',
      'vehicle',
      'email',
      'phone',
      'plate',
    ]);
    if (isValid) {
      setStep(2);
    }
  };

  const handleBack = () => {
    setStep(1);
  };

  const handleClose = () => {
    onClose();
    setTimeout(() => {
      form.reset();
      setStep(1);
    }, 200);
  };

  return (
    <Dialog open={isOpen} onOpenChange={(isOpen) => !isOpen && handleClose()}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Novo Agendamento - Passo {step} de 2</DialogTitle>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <div className={cn(step !== 1 && 'hidden', 'space-y-4')}>
              <FormField
                control={form.control}
                name="clientName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Nome Completo</FormLabel>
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
              </div>
              <div className="grid grid-cols-2 gap-4">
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
                  name="plate"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Placa do Veículo</FormLabel>
                      <FormControl>
                        <Input {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </div>

            <div className={cn(step !== 2 && 'hidden', 'space-y-4')}>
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
                                                (value) =>
                                                  value !== service.name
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
                        <SelectItem value="Aguardando">Aguardando</SelectItem>
                        <SelectItem value="Em Andamento">
                          Em Andamento
                        </SelectItem>
                        <SelectItem value="Finalizado">Finalizado</SelectItem>
                      </SelectContent>
                    </Select>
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
              {step === 1 && (
                <Button type="button" onClick={handleNext}>
                  Próximo
                </Button>
              )}
              {step === 2 && (
                <>
                  <Button type="button" variant="outline" onClick={handleBack}>
                    Voltar
                  </Button>
                  <Button type="submit">Criar Agendamento</Button>
                </>
              )}
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
