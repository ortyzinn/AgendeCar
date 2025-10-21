
'use client';
import type {
  Appointment,
  Estimate,
  CompletedJob,
  Client,
  Employee,
  Service,
  Expense,
} from './types';
import { PlaceHolderImages } from './placeholder-images';

const today = new Date();
const tomorrow = new Date(today);
tomorrow.setDate(tomorrow.getDate() + 1);
const yesterday = new Date(today);
yesterday.setDate(yesterday.getDate() - 1);
const nextWeek = new Date(today);
nextWeek.setDate(nextWeek.getDate() + 7);

export const clients: Client[] = [
  {
    id: 'CLI-001',
    name: 'João Silva',
    phone: '(11) 98765-4321',
    email: 'joao.silva@email.com',
    vehicles: [{ model: 'Honda Civic', plate: 'BRA2E19' }],
  },
  {
    id: 'CLI-002',
    name: 'Maria Oliveira',
    phone: '(21) 91234-5678',
    email: 'maria.oliveira@email.com',
    vehicles: [{ model: 'Toyota Corolla', plate: 'RIO2A18' }],
  },
  {
    id: 'CLI-003',
    name: 'Pedro Martins',
    phone: '(31) 99999-8888',
    email: 'pedro.martins@email.com',
    vehicles: [{ model: 'VW Nivus', plate: 'BEL3G45' }],
  },
   {
    id: 'CLI-004',
    name: 'Lucas Almeida',
    phone: '(41) 98877-6655',
    email: 'lucas.almeida@email.com',
    vehicles: [{ model: 'BMW 320i', plate: 'SAO4F56' }],
  },
  {
    id: 'CLI-005',
    name: 'Fernanda Lima',
    phone: '(51) 97766-5544',
    email: 'fernanda.lima@email.com',
    vehicles: [{ model: 'Jeep Compass', plate: 'FLN5G67' }],
  },
  {
    id: 'CLI-006',
    name: 'Rafael Costa',
    phone: '(61) 96655-4433',
    email: 'rafael.costa@email.com',
    vehicles: [{ model: 'Hyundai HB20', plate: 'POA6H78' }],
  },
  {
    id: 'CLI-007',
    name: 'André Santos',
    phone: '(71) 95544-3322',
    email: 'andre.santos@email.com',
    vehicles: [{ model: 'Nissan Kicks', plate: 'CUR7I89' }],
  },
  {
    id: 'CLI-008',
    name: 'Joana Pereira',
    phone: '(81) 94433-2211',
    email: 'joana.pereira@email.com',
    vehicles: [{ model: 'Fiat Argo', plate: 'MAN8J90' }],
  },
];

export const appointments: Appointment[] = [
  {
    id: 'APP-001',
    clientName: 'João Silva',
    services: ['Polimento Técnico'],
    vehicle: 'Honda Civic',
    plate: 'BRA2E19',
    dateTime: new Date(new Date(new Date().setDate(new Date().getDate() - 10)).setHours(9, 0, 0, 0)),
    professional: 'Ana Silva',
    status: 'Finalizado',
    value: 450,
    estimatedTime: '4 horas',
  },
  {
    id: 'APP-002',
    clientName: 'Maria Oliveira',
    services: ['Lavagem Detalhada'],
    vehicle: 'Toyota Corolla',
    plate: 'RIO2A18',
    dateTime: new Date(new Date(new Date().setDate(new Date().getDate() - 8)).setHours(11, 30, 0, 0)),
    professional: 'Carlos Souza',
    status: 'Finalizado',
    value: 120,
    estimatedTime: '1 hora 30 min',
  },
  {
    id: 'APP-003',
    clientName: 'Pedro Martins',
    services: ['Higienização Interna'],
    vehicle: 'VW Nivus',
    plate: 'BEL3G45',
    dateTime: new Date(new Date().setHours(14, 0, 0, 0)),
    professional: 'Ana Silva',
    status: 'Em Andamento',
    value: 250,
    estimatedTime: '3 horas',
  },
  {
    id: 'APP-004',
    clientName: 'Lucas Almeida',
    services: ['Vitrificação de Pintura'],
    vehicle: 'BMW 320i',
    plate: 'SAO4F56',
    dateTime: new Date(new Date(new Date().setDate(new Date().getDate() + 1)).setHours(8, 0, 0, 0)),
    professional: 'Bruno Lima',
    status: 'Aguardando',
    value: 1200,
    estimatedTime: '8 horas',
  },
  {
    id: 'APP-005',
    clientName: 'Fernanda Lima',
    services: ['Lavagem Simples'],
    vehicle: 'Jeep Compass',
    plate: 'FLN5G67',
    dateTime: new Date(new Date(new Date().setDate(new Date().getDate() - 1)).setHours(16, 0, 0, 0)),
    professional: 'Carlos Souza',
    status: 'Finalizado',
    value: 80,
    estimatedTime: '1 hora',
  },
  {
    id: 'APP-006',
    clientName: 'Rafael Costa',
    services: ['Polimento de Faróis'],
    vehicle: 'Hyundai HB20',
    plate: 'POA6H78',
    dateTime: new Date(new Date(new Date().setDate(new Date().getDate() + 7)).setHours(10, 0, 0, 0)),
    professional: 'Mariana Costa',
    status: 'Aguardando',
    value: 100,
    estimatedTime: '1 hora',
  },
   {
    id: 'APP-007',
    clientName: 'André Santos',
    vehicle: 'Nissan Kicks',
    plate: 'CUR7I89',
    services: ['Polimento Técnico'],
    value: 450,
    dateTime: new Date(new Date(new Date().setDate(new Date().getDate() - 5)).setHours(9, 0, 0, 0)),
    professional: 'Ana Silva',
    status: 'Finalizado',
    estimatedTime: '4 horas',
  },
  {
    id: 'APP-008',
    clientName: 'Joana Pereira',
    services: ['Remoção de Chuva Ácida'],
    vehicle: 'Fiat Argo',
    plate: 'MAN8J90',
    dateTime: new Date(new Date(new Date().setDate(new Date().getDate() - 2)).setHours(13, 0, 0, 0)),
    professional: 'Ana Silva',
    status: 'Finalizado',
    value: 180,
    estimatedTime: '1 hora 15 min',
  },
   {
    id: 'APP-009',
    clientName: 'João Silva',
    services: ['Lavagem Detalhada', 'Higienização Interna'],
    vehicle: 'Honda Civic',
    plate: 'BRA2E19',
    dateTime: new Date(new Date(new Date().setDate(new Date().getDate() - 3)).setHours(10, 0, 0, 0)),
    professional: 'Carlos Souza',
    status: 'Finalizado',
    value: 370,
    estimatedTime: '4 horas 30 min',
  },
  {
    id: 'APP-010',
    clientName: 'Maria Oliveira',
    services: ['Polimento de Faróis', 'Cristalização de Vidros'],
    vehicle: 'Toyota Corolla',
    plate: 'RIO2A18',
    dateTime: new Date(new Date(new Date().setDate(new Date().getDate() - 4)).setHours(14, 0, 0, 0)),
    professional: 'Ana Silva',
    status: 'Finalizado',
    value: 190,
    estimatedTime: '1 hora 45 min',
  },
];

export const estimates: Estimate[] = [
  {
    id: 'ORC-002',
    clientName: 'Roberto Dias',
    vehicle: 'Chevrolet Onix',
    plate: 'RDI0A22',
    services: ['Cristalização de Vidros'],
    professional: 'Ana Silva',
    value: 90,
    dateTime: new Date(new Date().setHours(10, 0, 0, 0)),
    estimatedTime: '45 min',
  },
  {
    id: 'ORC-003',
    clientName: 'Carla Andrade',
    vehicle: 'Ford Ka',
    plate: 'CAN2B33',
    services: ['Higienização do Ar Condicionado'],
    professional: 'Carlos Souza',
    value: 150,
    dateTime: new Date(new Date().setHours(15, 0, 0, 0)),
    estimatedTime: '1 hora',
  },
];

export const completedJobs: CompletedJob[] = appointments
  .filter((app) => app.status === 'Finalizado')
  .map((app) => ({
    id: app.id.replace('APP', 'JOB'),
    clientName: app.clientName,
    vehicle: app.vehicle,
    plate: app.plate,
    service: app.services.join(', '),
    value: app.value,
    deliveryDate: app.dateTime,
    professional: app.professional,
  }));



const employeeImages = Object.fromEntries(
  PlaceHolderImages.filter((p) => p.id.startsWith('employee-')).map((p) => [
    p.id,
    { url: p.imageUrl, hint: p.imageHint },
  ])
);

export const employees: Employee[] = [
  {
    id: 'FUNC-001',
    name: 'Ana Silva',
    specialty: 'Polimento e Vitrificação',
    phone: '(11) 91111-1111',
    email: 'ana.silva@agendecar.com',
    avatarUrl: employeeImages['employee-1']?.url,
    imageHint: employeeImages['employee-1']?.hint,
    cpf: '123.456.789-00',
    age: 28,
    birthDate: '1996-05-15',
  },
  {
    id: 'FUNC-002',
    name: 'Carlos Souza',
    specialty: 'Lavagem Detalhada',
    phone: '(11) 92222-2222',
    email: 'carlos.souza@agendecar.com',
    avatarUrl: employeeImages['employee-2']?.url,
    imageHint: employeeImages['employee-2']?.hint,
    cpf: '987.654.321-11',
    age: 35,
    birthDate: '1989-10-20',
  },
  {
    id: 'FUNC-003',
    name: 'Bruno Lima',
    specialty: 'Vitrificação de Pintura',
    phone: '(11) 93333-3333',
    email: 'bruno.lima@agendecar.com',
    avatarUrl: employeeImages['employee-3']?.url,
    imageHint: employeeImages['employee-3']?.hint,
    cpf: '111.222.333-44',
    age: 42,
    birthDate: '1982-01-30',
  },
  {
    id: 'FUNC-004',
    name: 'Mariana Costa',
    specialty: 'Higienização e Detalhes',
    phone: '(11) 94444-4444',
    email: 'mariana.costa@agendecar.com',
    avatarUrl: employeeImages['employee-4']?.url,
    imageHint: employeeImages['employee-4']?.hint,
    cpf: '444.555.666-77',
    age: 25,
    birthDate: '1999-03-25',
  },
];

export const services: Service[] = [
  {
    id: 'SERV-001',
    name: 'Polimento Técnico',
    professional: 'Ana Silva',
    value: 450,
    averageTime: '4 horas',
  },
  {
    id: 'SERV-002',
    name: 'Lavagem Detalhada',
    professional: 'Carlos Souza',
    value: 120,
    averageTime: '1 hora 30 min',
  },
  {
    id: 'SERV-003',
    name: 'Higienização Interna',
    professional: 'Mariana Costa',
    value: 250,
    averageTime: '3 horas',
  },
  {
    id: 'SERV-004',
    name: 'Vitrificação de Pintura',
    professional: 'Bruno Lima',
    value: 1200,
    averageTime: '8 horas',
  },
  {
    id: 'SERV-005',
    name: 'Lavagem Simples',
    professional: 'Carlos Souza',
    value: 80,
    averageTime: '1 hora',
  },
  {
    id: 'SERV-006',
    name: 'Polimento de Faróis',
    professional: 'Ana Silva',
    value: 100,
    averageTime: '1 hora',
  },
  {
    id: 'SERV-007',
    name: 'Cristalização de Vidros',
    professional: 'Ana Silva',
    value: 90,
    averageTime: '45 min'
  },
  {
    id: 'SERV-008',
    name: 'Higienização do Ar Condicionado',
    professional: 'Carlos Souza',
    value: 150,
    averageTime: '1 hora'
  },
  {
    id: 'SERV-009',
    name: 'Remoção de Chuva Ácida',
    professional: 'Ana Silva',
    value: 180,
    averageTime: '1 hora 15 min'
  }
];

export const expenses: Expense[] = [
  {
    id: 'BILL-001',
    status: 'Pago',
    description: 'Compra de cera automotiva',
    category: 'Produtos',
    date: '2024-07-28',
    value: 150.75,
  },
  {
    id: 'BILL-002',
    status: 'Vencido',
    description: 'Conta de luz',
    category: 'Contas Fixas',
    date: '2024-07-25',
    value: 320.5,
  },
  {
    id: 'BILL-003',
    status: 'Pago',
    description: 'Manutenção do compressor',
    category: 'Manutenção',
    date: new Date().toISOString().split('T')[0],
    value: 450.0,
  },
  {
    id: 'BILL-004',
    status: 'Pendente',
    description: 'Aluguel',
    category: 'Contas Fixas',
    date: new Date(new Date().getFullYear(), new Date().getMonth() + 1, 5).toISOString().split('T')[0],
    value: 1500,
  },
  {
    id: 'BILL-005',
    status: 'Pendente',
    description: 'Internet',
    category: 'Contas Fixas',
    date: new Date(new Date().getFullYear(), new Date().getMonth(), 28).toISOString().split('T')[0],
    value: 99.90,
  },
];

