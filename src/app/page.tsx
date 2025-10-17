'use client';

import { useState } from 'react';
import { StatsCards } from '@/components/dashboard/stats-cards';
import { CalendarView } from '@/components/dashboard/calendar-view';
import { SelectedDayAppointments } from '@/components/dashboard/selected-day-appointments';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { LayoutDashboard } from 'lucide-react';

export default function DashboardPage() {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(
    new Date()
  );

  return (
    <div className="flex flex-col gap-8">
      <div className="flex items-center gap-4">
        <LayoutDashboard className="h-8 w-8 text-primary drop-shadow-[0_0_0.3rem_hsl(var(--primary))]" />
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground">
            Uma visão geral do seu negócio com estatísticas e agendamentos.
          </p>
        </div>
      </div>

      <StatsCards />

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Calendário de Agendamentos</CardTitle>
            <CardDescription>
              Visão geral dos seus compromissos mensais. Clique em um dia para ver os detalhes.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <CalendarView date={selectedDate} setDate={setSelectedDate} />
          </CardContent>
        </Card>
        <div className="lg:col-span-1">
          <SelectedDayAppointments selectedDate={selectedDate} />
        </div>
      </div>
    </div>
  );
}
