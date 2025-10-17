'use client';

import {
  Bar,
  BarChart,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import type { Estimate } from '@/lib/types';
import { eachMonthOfInterval, format, subMonths, startOfMonth } from 'date-fns';
import { ptBR } from 'date-fns/locale';

interface EstimatesChartProps {
  estimates: Estimate[];
}

export function EstimatesChart({ estimates }: EstimatesChartProps) {
  const now = new Date();
  const sixMonthsAgo = subMonths(now, 5);

  const monthsInterval = eachMonthOfInterval({
    start: startOfMonth(sixMonthsAgo),
    end: startOfMonth(now),
  });

  const data = monthsInterval.map((month) => {
    const monthName = format(month, 'MMM', { locale: ptBR });
    const count = estimates.filter(
      (est) => format(est.dateTime, 'yyyy-MM') === format(month, 'yyyy-MM')
    ).length;

    return { name: monthName.charAt(0).toUpperCase() + monthName.slice(1), total: count };
  });

  return (
    <Card>
      <CardHeader>
        <CardTitle>Orçamentos por Mês</CardTitle>
        <CardDescription>
          Contagem de orçamentos nos últimos 6 meses.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="name" tickLine={false} axisLine={false} />
              <YAxis allowDecimals={false} tickLine={false} axisLine={false} />
              <Tooltip
                cursor={{ fill: 'hsl(var(--muted))' }}
                contentStyle={{
                  backgroundColor: 'hsl(var(--background))',
                  borderColor: 'hsl(var(--border))',
                }}
              />
              <Legend />
              <Bar dataKey="total" fill="hsl(var(--primary))" name="Orçamentos" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
