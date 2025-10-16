'use client';

import * as React from 'react';
import { Calendar } from '@/components/ui/calendar';
import { appointments } from '@/lib/data';
import { isSameDay } from 'date-fns';

export function CalendarView() {
  const [date, setDate] = React.useState<Date | undefined>(new Date());

  const appointmentsByDay = appointments.reduce((acc, appointment) => {
    const day = appointment.dateTime.toISOString().split('T')[0];
    if (!acc[day]) {
      acc[day] = 0;
    }
    acc[day]++;
    return acc;
  }, {} as Record<string, number>);

  const daysWithAppointments = Object.keys(appointmentsByDay).map(
    (day) => new Date(day)
  );

  const fullDays = Object.entries(appointmentsByDay)
    .filter(([, count]) => count >= 4) // Assuming 4+ appointments is a "full" day
    .map(([day]) => new Date(day));

  const modifiers = {
    hasAppointments: daysWithAppointments,
    full: fullDays,
  };

  const modifiersClassNames = {
    hasAppointments:
      'relative !text-primary-foreground bg-accent/50 rounded-md',
    full: 'relative !text-primary-foreground bg-primary/70 rounded-md',
    today: 'bg-primary text-primary-foreground rounded-md',
  };

  return (
    <Calendar
      mode="single"
      selected={date}
      onSelect={setDate}
      className="w-full"
      modifiers={modifiers}
      modifiersClassNames={modifiersClassNames}
      components={{
        DayContent: ({ date }) => {
          const dayStr = date.toISOString().split('T')[0];
          const count = appointmentsByDay[dayStr];
          const isFull = fullDays.some((d) => isSameDay(d, date));
          return (
            <div className="relative h-full w-full">
              {date.getDate()}
              {count > 0 && (
                <span
                  className={`absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full text-xs ${
                    isFull ? 'bg-destructive' : 'bg-primary'
                  } text-primary-foreground`}
                >
                  {count}
                </span>
              )}
            </div>
          );
        },
      }}
    />
  );
}
