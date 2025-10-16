export type AppointmentStatus =
  | 'Pendente'
  | 'Em Andamento'
  | 'Concluído'
  | 'Cancelado';

export type EstimateStatus = 'Em análise' | 'Aprovado' | 'Recusado';

export interface Appointment {
  id: string;
  clientName: string;
  service: string;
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
  service: string;
  estimatedTime: string;
  value: number;
  status: EstimateStatus;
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
