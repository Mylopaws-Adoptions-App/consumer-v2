import { format } from 'date-fns';

function getOrdinalSuffix(day: number) {
  if (day > 3 && day < 21) return 'th'; // covers 11th to 19th
  switch (day % 10) {
    case 1:
      return 'st';
    case 2:
      return 'nd';
    case 3:
      return 'rd';
    default:
      return 'th';
  }
}

export function formatDate(date: Date) {
  const day = date.getDate();
  const ordinalSuffix = getOrdinalSuffix(day);
  const formattedDate = format(date, 'EEE, d');
  const month = format(date, 'MMM');
  return `${formattedDate}${ordinalSuffix} ${month}`;
}

export function formatTime(date: Date) {
  return date.toLocaleTimeString();
}
