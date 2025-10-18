
export type AppointmentStatus =
  | 'Aguardando'
  | 'Em Andamento'
  | 'Finalizado';

export type EstimateStatus = 'Em análise' | 'Aprovado' | 'Recusado';

export type ExpenseStatus = 'Pago' | 'Vencido' | 'Pendente';

export interface Appointment {
  id: string;
  clientName: string;
  services: string[]; // Changed from service: string
  vehicle: string;
  plate?: string;
  dateTime: Date;
  professional: string;
  status: AppointmentStatus;
  value: number;
  estimatedTime?: string;
}

export interface Estimate {
  id: string;
  clientName: string;
  vehicle: string;
  plate?: string;
  services: string[]; // Changed from service: string
  professional: string;
  value: number;
  dateTime: Date;
  estimatedTime?: string;
}

export interface CompletedJob {
  id: string;
  clientName: string;
  vehicle: string;
  plate?: string;
  service: string;
  value: number;
  deliveryDate: Date;
  professional: string;
}

export interface Vehicle {
  model: string;
  plate: string;
}

export interface Client {
  id: string;
  name: string;
  phone: string;
  email: string;
  vehicles: Vehicle[];
}

export interface Employee {
  id: string;
  name: string;
  specialty: string;
  phone: string;
  email: string;
  avatarUrl: any;
  imageHint: string;
  cpf: string;
  age: number;
  birthDate: string;
}

export interface Service {
  id: string;
  name: string;
  professional: string;
  value: number;
  averageTime: string;
}

export interface Expense {
    id: string;
    status: ExpenseStatus;
    description: string;
    category: string;
    date: string;
    value: number;
}
