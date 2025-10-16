import { StatsCards } from '@/components/dashboard/stats-cards';
import { CalendarView } from '@/components/dashboard/calendar-view';
import { UpcomingAppointments } from '@/components/dashboard/upcoming-appointments';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-8">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
      </div>

      <StatsCards />

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Calendário de Agendamentos</CardTitle>
            <CardDescription>
              Visão geral dos seus compromissos mensais.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <CalendarView />
          </CardContent>
        </Card>
        <div className="lg:col-span-1">
          <UpcomingAppointments />
        </div>
      </div>
    </div>
  );
}
