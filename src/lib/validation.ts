/**
 * Shared validation rules and helpers for Suncore Immigration forms.
 */

// Strict RFC-compliant email regex
export const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

// Phone digits check (7 to 15 digits according to ITU-T E.164)
export const PHONE_CLEAN_REGEX = /\D/g;

export function isValidEmail(email: string): boolean {
  if (!email || typeof email !== "string") return false;
  const trimmed = email.trim();
  if (trimmed.length > 254) return false;
  return EMAIL_REGEX.test(trimmed);
}

export function isValidPhone(phone: string): boolean {
  if (!phone || typeof phone !== "string") return false;
  const digits = phone.replace(PHONE_CLEAN_REGEX, "");
  // Standard phone numbers must have between 7 and 15 digits
  return digits.length >= 7 && digits.length <= 15;
}

export function isValidName(name: string): boolean {
  if (!name || typeof name !== "string") return false;
  const trimmed = name.trim();
  if (trimmed.length < 2 || trimmed.length > 60) return false;
  // Allows letters, spaces, hyphens, and apostrophes (e.g. O'Connor, Jean-Luc, Sarah Khan)
  return /^[\p{L}\s'.-]{2,60}$/u.test(trimmed);
}

export interface NumberValidationOptions {
  label?: string;
  required?: boolean;
  min?: number;
  max?: number;
  currency?: string;
}

/**
 * Validates a currency/financial amount string (e.g. "25,000", "C$35000", "asa").
 * Returns an error message string if invalid, or null if valid.
 */
export function validateCurrencyAmount(
  value: string,
  options: NumberValidationOptions = {}
): string | null {
  const {
    label = "Amount",
    required = true,
    min = 0,
    max = 50000000,
    currency = "CAD",
  } = options;

  const raw = value ? value.trim() : "";

  if (!raw) {
    if (required) return `${label} is required`;
    return null;
  }

  // Strip standard currency symbols and grouping commas
  const cleaned = raw.replace(/[$,\s]/g, "");

  // Must only contain digits and at most one decimal point
  if (!/^\d+(\.\d{1,2})?$/.test(cleaned)) {
    return `${label} must be a valid number (e.g. 25,000). Letters like "${raw.slice(0, 8)}" are not allowed`;
  }

  const num = parseFloat(cleaned);
  if (isNaN(num)) {
    return `${label} must be a valid numeric amount`;
  }

  if (num < min) {
    return `${label} must be at least ${currency} ${min.toLocaleString()}`;
  }

  if (num > max) {
    return `${label} cannot exceed ${currency} ${max.toLocaleString()}`;
  }

  return null;
}

/**
 * Validates an integer number string (e.g. Age, Years of study, Employees).
 */
export function validateInteger(
  value: string,
  options: { label?: string; required?: boolean; min?: number; max?: number } = {}
): string | null {
  const { label = "Value", required = true, min = 0, max = 100 } = options;
  const raw = value ? value.trim() : "";

  if (!raw) {
    if (required) return `${label} is required`;
    return null;
  }

  if (!/^\d+$/.test(raw)) {
    return `${label} must be a whole number (digits only)`;
  }

  const num = parseInt(raw, 10);
  if (isNaN(num)) return `${label} must be a valid number`;

  if (num < min) {
    return `${label} must be at least ${min}`;
  }

  if (num > max) {
    return `${label} cannot exceed ${max}`;
  }

  return null;
}
