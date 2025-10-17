export type AppointmentStatus =
  | 'Aguardando'
  | 'Em Andamento'
  | 'Finalizado';

export type EstimateStatus = 'Em análise' | 'Aprovado' | 'Recusado';

export interface Appointment {
  id: string;
  clientName: string;
  services: string[]; // Changed from service: string
  vehicle: string;
  dateTime: Date;
  professional: string;
  status: AppointmentStatus;
  value: number;
}

export interface Estimate {
  id: string;
  clientName: string;
  vehicle: string;
  services: string[]; // Changed from service: string
  professional: string;
  value: number;
  dateTime: Date;
}

export interface CompletedJob {
  id: string;
  clientName: string;
  vehicle: string;
  service: string;
  value: number;
  deliveryDate: Date;
  professional: string;
}

export interface Client {
  id: string;
  name: string;
  phone: string;
  email: string;
  vehicle: string;
  plate: string;
}

export interface Employee {
  id: string;
  name: string;
  specialty: string;
  phone: string;
  email: string;
  avatarUrl: string;
  imageHint: string;
}

export interface Service {
  id: string;
  name: string;
  professional: string;
  value: number;
  averageTime: string;
}
