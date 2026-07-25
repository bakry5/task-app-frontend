import { format, isBefore, startOfDay } from 'date-fns';

export function formatDate(value) {
  if (!value) return '—';
  return format(new Date(value), 'MMM d, yyyy');
}

export function isOverdue(value, status) {
  if (!value || status === 'Done') return false;
  return isBefore(new Date(value), startOfDay(new Date()));
}

export function getSerial(id) {
  return `TCK-${id.slice(-4).toUpperCase()}`;
}
