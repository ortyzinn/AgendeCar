'use client';

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { FileDown, Filter, CheckCircle, Calendar, DollarSign } from 'lucide-react';
import { appointments, employees, services } from '@/lib/data';
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import jsPDF from 'jspdf';
import 'jspdf-autotable';
import type { CompletedJob } from '@/lib/types';
import { useAppContext } from '@/context/app-context';
import { format, subDays, isWithinInterval } from 'date-fns';
import { useState } from 'react';

interface jsPDFWithAutoTable extends jsPDF {
  autoTable: (options: any) => jsPDF;
}

export default function ServicosConcluidosPage() {
  const { logoUrl, companyName } = useAppContext();
  const [professionalFilter, setProfessionalFilter] = useState<string>('Todos');
  const [serviceFilter, setServiceFilter] = useState<string>('Todos');
  const [dateFilter, setDateFilter] = useState<string>('all');

  const allProfessionals = ['Todos', ...Array.from(new Set(employees.map(e => e.name)))];
  const allServices = ['Todos', ...Array.from(new Set(services.map(s => s.name)))];

  const completedJobs: CompletedJob[] = appointments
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

  const filteredJobs = completedJobs.filter(job => {
    const professionalMatch = professionalFilter === 'Todos' || job.professional === professionalFilter;
    const serviceMatch = serviceFilter === 'Todos' || job.service.includes(serviceFilter);
    
    let dateMatch = true;
    if (dateFilter !== 'all') {
      const now = new Date();
      const days = parseInt(dateFilter);
      const startDate = subDays(now, days);
      dateMatch = job.deliveryDate >= startDate;
    }
    
    return professionalMatch && serviceMatch && dateMatch;
  });

  const generatePdf = () => {
    const doc = new jsPDF() as jsPDFWithAutoTable;
    const tableColumn = ["Cliente", "Veículo", "Placa", "Serviço", "Profissional", "Data de Entrega", "Valor"];
    const tableRows: (string | number)[][] = [];

    filteredJobs.forEach(job => {
      const jobData = [
        job.clientName,
        job.vehicle,
        job.plate || '',
        job.service,
        job.professional,
        format(job.deliveryDate, 'dd/MM/yyyy'),
        job.value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
      ];
      tableRows.push(jobData);
    });
    
    const totalValue = filteredJobs.reduce((sum, job) => sum + job.value, 0);

    const addHeader = () => {
      if (logoUrl) {
        try {
          const img = new Image();
          img.crossOrigin = 'Anonymous';
          img.src = logoUrl;
          img.onload = () => {
            const canvas = document.createElement('canvas');
            const ctx = canvas.getContext('2d');
            if (ctx) {
              canvas.width = img.width;
              canvas.height = img.height;
              ctx.drawImage(img, 0, 0);
              const dataUrl = canvas.toDataURL('image/png');
              doc.addImage(dataUrl, 'PNG', 14, 12, 30, 15);
            }
            addContent();
          }
          img.onerror = () => {
            console.error("Failed to load image for PDF.");
            addContent();
          }
        } catch(e) {
          console.error("Error processing image for PDF:", e);
          addContent();
        }
      } else {
         addContent();
      }
    };
    
    const addContent = () => {
      doc.setFontSize(18);
      doc.text(companyName || 'Relatório de Serviços Concluídos', logoUrl ? 50 : 14, 22);
      doc.setFontSize(11);
      doc.setTextColor(100);
      
      const today = format(new Date(), 'dd/MM/yyyy HH:mm');
      doc.text(`Relatório gerado em: ${today}`, 14, 30);

      doc.autoTable({
        startY: 35,
        head: [tableColumn],
        body: tableRows,
        theme: 'striped',
        headStyles: { fillColor: [38, 113, 224] },
        foot: [[
            { content: 'Total', colSpan: 6, styles: { halign: 'right', fontStyle: 'bold' } },
            { content: totalValue.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }), styles: { fontStyle: 'bold', textColor: [0, 0, 0] } }
        ]],
        footStyles: { fillColor: [240, 248, 255], textColor: [0, 0, 0] }
      });

      doc.save(`relatorio_servicos_concluidos_${format(new Date(), 'yyyy-MM-dd')}.pdf`);
    }

    addHeader();
  };
  
  const now = new Date();
  const thirtyDaysAgo = subDays(now, 30);
  const sevenDaysAgo = subDays(now, 7);

  const jobsLast30Days = completedJobs.filter(job => isWithinInterval(job.deliveryDate, { start: thirtyDaysAgo, end: now }));
  const jobsLast7Days = completedJobs.filter(job => isWithinInterval(job.deliveryDate, { start: sevenDaysAgo, end: now }));

  const servicesCount30 = jobsLast30Days.length;
  const servicesCount7 = jobsLast7Days.length;
  const revenue30 = jobsLast30Days.reduce((sum, job) => sum + job.value, 0);
  const revenue7 = jobsLast7Days.reduce((sum, job) => sum + job.value, 0);


  return (
    <div className="space-y-6">
      <div className="flex flex-row items-center justify-between">
        <div className="flex items-center gap-4">
          <CheckCircle className="h-8 w-8 text-primary drop-shadow-[0_0_0.3rem_hsl(var(--primary))]" />
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Serviços Concluídos</h1>
            <p className="text-muted-foreground">
              Histórico de todos os serviços finalizados.
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm" className="h-8 gap-1">
                <Filter className="h-3.5 w-3.5" />
                <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
                  Filtrar por Profissional
                </span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>Profissional</DropdownMenuLabel>
              <DropdownMenuSeparator />
              {allProfessionals.map(prof => (
                <DropdownMenuCheckboxItem 
                  key={prof}
                  checked={professionalFilter === prof} 
                  onSelect={() => setProfessionalFilter(prof)}
                >
                  {prof}
                </DropdownMenuCheckboxItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
          
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm" className="h-8 gap-1">
                <Filter className="h-3.5 w-3.5" />
                <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
                  Filtrar por Serviço
                </span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>Serviço</DropdownMenuLabel>
              <DropdownMenuSeparator />
              {allServices.map(serv => (
                <DropdownMenuCheckboxItem 
                  key={serv}
                  checked={serviceFilter === serv} 
                  onSelect={() => setServiceFilter(serv)}
                >
                  {serv}
                </DropdownMenuCheckboxItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm" className="h-8 gap-1">
                <Calendar className="h-3.5 w-3.5" />
                <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
                  Filtrar por Data
                </span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>Período</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuCheckboxItem checked={dateFilter === 'all'} onSelect={() => setDateFilter('all')}>Tudo</DropdownMenuCheckboxItem>
              <DropdownMenuCheckboxItem checked={dateFilter === '7'} onSelect={() => setDateFilter('7')}>Últimos 7 dias</DropdownMenuCheckboxItem>
              <DropdownMenuCheckboxItem checked={dateFilter === '15'} onSelect={() => setDateFilter('15')}>Últimos 15 dias</DropdownMenuCheckboxItem>
              <DropdownMenuCheckboxItem checked={dateFilter === '30'} onSelect={() => setDateFilter('30')}>Últimos 30 dias</DropdownMenuCheckboxItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <Button size="sm" onClick={generatePdf}>
            <FileDown className="h-3.5 w-3.5" />
            <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
              Gerar PDF
            </span>
          </Button>
        </div>
      </div>
      
       <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Serviços (Últimos 7 dias)</CardTitle>
            <CheckCircle className="h-6 w-6 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{servicesCount7}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Receita (Últimos 7 dias)</CardTitle>
            <DollarSign className="h-6 w-6 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {revenue7.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
            </div>
          </CardContent>
        </Card>
         <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Serviços (Últimos 30 dias)</CardTitle>
            <CheckCircle className="h-6 w-6 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{servicesCount30}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Receita (Últimos 30 dias)</CardTitle>
            <DollarSign className="h-6 w-6 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {revenue30.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardContent className="pt-6">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Cliente</TableHead>
                <TableHead>Veículo</TableHead>
                <TableHead>Placa</TableHead>
                <TableHead>Serviço</TableHead>
                <TableHead>Profissional</TableHead>
                <TableHead>Data de Entrega</TableHead>
                <TableHead className="text-right">Valor</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredJobs
                .sort((a, b) => b.deliveryDate.getTime() - a.deliveryDate.getTime())
                .map((job) => (
                  <TableRow key={job.id}>
                    <TableCell className="font-medium">{job.clientName}</TableCell>
                    <TableCell>{job.vehicle}</TableCell>
                    <TableCell>{job.plate}</TableCell>
                    <TableCell>{job.service}</TableCell>
                    <TableCell>{job.professional}</TableCell>
                    <TableCell>
                      {job.deliveryDate.toLocaleDateString('pt-BR', { timeZone: 'UTC' })}
                    </TableCell>
                    <TableCell className="text-right">
                      {job.value.toLocaleString('pt-BR', {
                        style: 'currency',
                        currency: 'BRL',
                      })}
                    </TableCell>
                  </TableRow>
                ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
