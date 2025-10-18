import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import { type Appointment } from './types';
import { appointments } from './data';
import {
  areIntervalsOverlapping,
  addMinutes,
} from 'date-fns';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatTime(totalMinutes: number): string {
  if (totalMinutes === 0) return '0 min';
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;

  let result = '';
  if (hours > 0) {
    result += `${hours} hora${hours > 1 ? 's' : ''}`;
  }
  if (minutes > 0) {
    result += `${result.length > 0 ? ' ' : ''}${minutes} min`;
  }
  return result;
}

export const parseTime = (timeString: string): number => {
  if (!timeString) return 0;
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

export function checkAvailability(
  professional: string,
  newAppointmentStart: Date,
  newAppointmentEnd: Date,
  excludeAppointmentId?: string
): boolean {
  const professionalAppointments = appointments.filter(
    (app) => app.professional === professional && app.id !== excludeAppointmentId
  );

  for (const existingApp of professionalAppointments) {
    const existingStart = existingApp.dateTime;
    const existingDuration = parseTime(existingApp.estimatedTime || '0 min');
    const existingEnd = addMinutes(existingStart, existingDuration);

    if (
      areIntervalsOverlapping(
        { start: newAppointmentStart, end: newAppointmentEnd },
        { start: existingStart, end: existingEnd },
        { inclusive: false }
      )
    ) {
      return false; // Found a conflict
    }
  }

  return true; // No conflicts
}
