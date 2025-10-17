import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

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
