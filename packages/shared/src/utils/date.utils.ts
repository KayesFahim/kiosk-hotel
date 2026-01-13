import { format, differenceInDays, addDays, isAfter, isBefore } from 'date-fns';

/**
 * Format a date to a readable string
 */
export function formatDate(date: Date | string, formatStr: string = 'PPP'): string {
  return format(new Date(date), formatStr);
}

/**
 * Calculate number of nights between check-in and check-out
 */
export function calculateNights(checkIn: Date | string, checkOut: Date | string): number {
  return differenceInDays(new Date(checkOut), new Date(checkIn));
}

/**
 * Check if a date range overlaps with another date range
 */
export function isDateRangeOverlap(
  range1Start: Date,
  range1End: Date,
  range2Start: Date,
  range2End: Date
): boolean {
  return isBefore(range1Start, range2End) && isAfter(range1End, range2Start);
}

/**
 * Generate an array of dates between start and end
 */
export function getDateRange(start: Date, end: Date): Date[] {
  const dates: Date[] = [];
  let currentDate = new Date(start);

  while (isBefore(currentDate, end) || currentDate.getTime() === end.getTime()) {
    dates.push(new Date(currentDate));
    currentDate = addDays(currentDate, 1);
  }

  return dates;
}

/**
 * Check if a date is within a range
 */
export function isDateInRange(date: Date, start: Date, end: Date): boolean {
  return !isBefore(date, start) && !isAfter(date, end);
}
