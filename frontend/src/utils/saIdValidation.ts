/**
 * South African ID Number Validation and Parsing
 * Format: YYMMDD SSSS C A Z
 * - YYMMDD: Date of birth
 * - SSSS: Gender and sequence (0000-4999 = female, 5000-9999 = male)
 * - C: Citizenship (0 = SA citizen, 1 = permanent resident)
 * - A: Usually 8 or 9
 * - Z: Checksum digit
 */

export interface SAIdInfo {
  isValid: boolean;
  dateOfBirth: string | null; // YYYY-MM-DD format
  gender: 'male' | 'female' | null;
  citizenship: 'citizen' | 'permanent_resident' | null;
  age: number | null;
}

/**
 * Validates SA ID number format and checksum
 */
export function validateSAId(idNumber: string): SAIdInfo {
  const result: SAIdInfo = {
    isValid: false,
    dateOfBirth: null,
    gender: null,
    citizenship: null,
    age: null,
  };

  // Remove spaces and validate length
  const cleanId = idNumber.replace(/\s/g, '');
  if (cleanId.length !== 13 || !/^\d{13}$/.test(cleanId)) {
    return result;
  }

  // Extract components
  const yy = parseInt(cleanId.substring(0, 2));
  const mm = parseInt(cleanId.substring(2, 4));
  const dd = parseInt(cleanId.substring(4, 6));
  const gender = parseInt(cleanId.substring(6, 10));
  const citizenship = parseInt(cleanId.substring(10, 11));

  // Validate date components
  if (mm < 1 || mm > 12 || dd < 1 || dd > 31) {
    return result;
  }

  // Determine century (assume <50 = 2000s, >=50 = 1900s)
  const currentYear = new Date().getFullYear();
  const currentCentury = Math.floor(currentYear / 100);
  const twoDigitCurrentYear = currentYear % 100;

  let century: number;
  if (yy <= twoDigitCurrentYear + 10) {
    century = currentCentury; // Born in 2000s
  } else {
    century = currentCentury - 1; // Born in 1900s
  }

  const fullYear = century * 100 + yy;

  // Validate date is not in future
  const birthDate = new Date(fullYear, mm - 1, dd);
  if (birthDate > new Date()) {
    return result;
  }

  // Validate checksum using Luhn algorithm
  const digits = cleanId.split('').map(Number);
  let sum = 0;

  for (let i = 0; i < 12; i++) {
    let digit = digits[i];
    if (i % 2 === 1) {
      digit *= 2;
      if (digit > 9) {
        digit -= 9;
      }
    }
    sum += digit;
  }

  const calculatedChecksum = (10 - (sum % 10)) % 10;
  const providedChecksum = digits[12];

  if (calculatedChecksum !== providedChecksum) {
    return result;
  }

  // Calculate age
  const today = new Date();
  let age = today.getFullYear() - fullYear;
  if (today.getMonth() < mm - 1 || (today.getMonth() === mm - 1 && today.getDate() < dd)) {
    age--;
  }

  // All validations passed
  result.isValid = true;
  result.dateOfBirth = `${fullYear}-${String(mm).padStart(2, '0')}-${String(dd).padStart(2, '0')}`;
  result.gender = gender >= 5000 ? 'male' : 'female';
  result.citizenship = citizenship === 0 ? 'citizen' : 'permanent_resident';
  result.age = age;

  return result;
}

/**
 * Formats SA ID number with spaces for display
 */
export function formatSAId(idNumber: string): string {
  const clean = idNumber.replace(/\s/g, '');
  if (clean.length !== 13) return idNumber;

  return `${clean.substring(0, 6)} ${clean.substring(6, 10)} ${clean.substring(10, 11)} ${clean.substring(11, 12)} ${clean.substring(12, 13)}`;
}
