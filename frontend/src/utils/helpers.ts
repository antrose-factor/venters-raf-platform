import type { AlertLevel, CaseStage } from '../types';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';

dayjs.extend(relativeTime);

// Utility for merging Tailwind classes
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Format date
export function formatDate(date: string | Date, format: string = 'MMM D, YYYY'): string {
  return dayjs(date).format(format);
}

// Get relative time (e.g., "2 hours ago")
export function getRelativeTime(date: string | Date): string {
  return dayjs(date).fromNow();
}

// Calculate days until prescription
export function calculateDaysUntilPrescription(accidentDate: string): number {
  const prescriptionDate = dayjs(accidentDate).add(3, 'years');
  return prescriptionDate.diff(dayjs(), 'days');
}

// Get alert level based on days until prescription
export function getAlertLevel(daysUntil: number): AlertLevel {
  if (daysUntil < 0) return 'critical';
  if (daysUntil <= 30) return 'critical';
  if (daysUntil <= 90) return 'red';
  if (daysUntil <= 180) return 'orange';
  if (daysUntil <= 365) return 'yellow';
  return 'green';
}

// Get alert level color classes
export function getAlertLevelColor(level: AlertLevel): {
  bg: string;
  text: string;
  border: string;
} {
  switch (level) {
    case 'green':
      return {
        bg: 'bg-green-100',
        text: 'text-green-800',
        border: 'border-green-300',
      };
    case 'yellow':
      return {
        bg: 'bg-yellow-100',
        text: 'text-yellow-800',
        border: 'border-yellow-300',
      };
    case 'orange':
      return {
        bg: 'bg-orange-100',
        text: 'text-orange-800',
        border: 'border-orange-300',
      };
    case 'red':
      return {
        bg: 'bg-red-100',
        text: 'text-red-800',
        border: 'border-red-300',
      };
    case 'critical':
      return {
        bg: 'bg-red-200',
        text: 'text-red-900',
        border: 'border-red-500',
      };
  }
}

// Get case stage label
export function getCaseStageLabel(stage: CaseStage): string {
  switch (stage) {
    case 'investigation':
      return 'Investigation';
    case 'submission_to_raf':
      return 'Submission to RAF';
    case 'litigation':
      return 'Litigation';
    case 'trial_settlement':
      return 'Trial/Settlement';
    case 'closed':
      return 'Closed';
  }
}

// Get case stage color
export function getCaseStageColor(stage: CaseStage): {
  bg: string;
  text: string;
} {
  switch (stage) {
    case 'investigation':
      return { bg: 'bg-blue-100', text: 'text-blue-800' };
    case 'submission_to_raf':
      return { bg: 'bg-yellow-100', text: 'text-yellow-800' };
    case 'litigation':
      return { bg: 'bg-orange-100', text: 'text-orange-800' };
    case 'trial_settlement':
      return { bg: 'bg-green-100', text: 'text-green-800' };
    case 'closed':
      return { bg: 'bg-gray-100', text: 'text-gray-800' };
  }
}

// Format South African phone number
export function formatPhoneNumber(phone?: string): string {
  if (!phone) return '-';
  // Basic formatting for SA numbers
  return phone.replace(/(\+27)(\d{2})(\d{3})(\d{4})/, '$1 $2 $3 $4');
}

// Truncate text
export function truncate(text: string, length: number = 50): string {
  if (text.length <= length) return text;
  return text.substring(0, length) + '...';
}
