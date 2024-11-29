import { format } from 'date-fns';

export function formatDate(date: Date) {
  // This helper function creates the ordinal suffix (st, nd, rd, th)
  const getOrdinalSuffix = (n: number): string => {
    // Convert the number to its last two digits for special cases like 11th, 12th, 13th
    const lastTwo = n % 100;
    if (lastTwo >= 11 && lastTwo <= 13) {
      return 'th';
    }

    // For all other numbers, check the last digit
    const lastDigit = n % 10;
    switch (lastDigit) {
      case 1:
        return 'st';
      case 2:
        return 'nd';
      case 3:
        return 'rd';
      default:
        return 'th';
    }
  };

  // Get the day number using date-fns for consistency
  const day = parseInt(format(date, 'd'));

  // Format the complete date using a single date-fns call
  // 'EEE' gives abbreviated weekday (Mon, Tue, etc.)
  // 'd' gives day of month without leading zeros
  // 'MMM' gives abbreviated month name (Jan, Feb, etc.)
  return `${format(date, 'EEE')}, ${day}${getOrdinalSuffix(day)} ${format(date, 'MMM')}`;
}

export function formatTime(date: Date) {
  // Using format pattern 'hh:mm aaa' where:
  // hh = hours in 12-hour format (01-12)
  // mm = minutes (00-59)
  // aaa = AM/PM marker
  return format(date, 'hh:mm aaa');
}
