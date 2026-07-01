/**
 * Validation utilities for common input patterns
 * Provides type-safe validation for coordinates, temperature, salinity, etc.
 */

import {
  MIN_LATITUDE,
  MAX_LATITUDE,
  MIN_LONGITUDE,
  MAX_LONGITUDE,
  MIN_TEMPERATURE,
  MAX_TEMPERATURE,
  MIN_SALINITY,
  MAX_SALINITY,
  MIN_OCEAN_DEPTH,
  MAX_OCEAN_DEPTH,
} from '@/constants';

/** Validation result with success flag and error message */
interface ValidationResult {
  isValid: boolean;
  error?: string;
}

/**
 * Validates latitude coordinate
 * @param latitude - Latitude value to validate
 * @returns Validation result
 */
export function validateLatitude(latitude: number): ValidationResult {
  if (typeof latitude !== 'number' || isNaN(latitude)) {
    return { isValid: false, error: 'Latitude must be a number' };
  }
  if (latitude < MIN_LATITUDE || latitude > MAX_LATITUDE) {
    return {
      isValid: false,
      error: `Latitude must be between ${MIN_LATITUDE} and ${MAX_LATITUDE}`,
    };
  }
  return { isValid: true };
}

/**
 * Validates longitude coordinate
 * @param longitude - Longitude value to validate
 * @returns Validation result
 */
export function validateLongitude(longitude: number): ValidationResult {
  if (typeof longitude !== 'number' || isNaN(longitude)) {
    return { isValid: false, error: 'Longitude must be a number' };
  }
  if (longitude < MIN_LONGITUDE || longitude > MAX_LONGITUDE) {
    return {
      isValid: false,
      error: `Longitude must be between ${MIN_LONGITUDE} and ${MAX_LONGITUDE}`,
    };
  }
  return { isValid: true };
}

/**
 * Validates geographic coordinates (latitude and longitude)
 * @param latitude - Latitude coordinate
 * @param longitude - Longitude coordinate
 * @returns Validation result
 */
export function validateCoordinates(latitude: number, longitude: number): ValidationResult {
  const latValidation = validateLatitude(latitude);
  if (!latValidation.isValid) {
    return latValidation;
  }

  const lonValidation = validateLongitude(longitude);
  if (!lonValidation.isValid) {
    return lonValidation;
  }

  return { isValid: true };
}

/**
 * Validates ocean temperature
 * @param temperature - Temperature in Celsius
 * @returns Validation result
 */
export function validateTemperature(temperature: number): ValidationResult {
  if (typeof temperature !== 'number' || isNaN(temperature)) {
    return { isValid: false, error: 'Temperature must be a number' };
  }
  if (temperature < MIN_TEMPERATURE || temperature > MAX_TEMPERATURE) {
    return {
      isValid: false,
      error: `Temperature must be between ${MIN_TEMPERATURE}°C and ${MAX_TEMPERATURE}°C`,
    };
  }
  return { isValid: true };
}

/**
 * Validates ocean salinity
 * @param salinity - Salinity in PSU (Practical Salinity Units)
 * @returns Validation result
 */
export function validateSalinity(salinity: number): ValidationResult {
  if (typeof salinity !== 'number' || isNaN(salinity)) {
    return { isValid: false, error: 'Salinity must be a number' };
  }
  if (salinity < MIN_SALINITY || salinity > MAX_SALINITY) {
    return {
      isValid: false,
      error: `Salinity must be between ${MIN_SALINITY} and ${MAX_SALINITY} PSU`,
    };
  }
  return { isValid: true };
}

/**
 * Validates ocean depth
 * @param depth - Depth in meters
 * @returns Validation result
 */
export function validateDepth(depth: number): ValidationResult {
  if (typeof depth !== 'number' || isNaN(depth)) {
    return { isValid: false, error: 'Depth must be a number' };
  }
  if (depth < MIN_OCEAN_DEPTH || depth > MAX_OCEAN_DEPTH) {
    return {
      isValid: false,
      error: `Depth must be between ${MIN_OCEAN_DEPTH}m and ${MAX_OCEAN_DEPTH}m`,
    };
  }
  return { isValid: true };
}

/**
 * Validates if a value is within a range
 * @param value - Value to validate
 * @param min - Minimum allowed value
 * @param max - Maximum allowed value
 * @returns Validation result
 */
export function validateRange(value: number, min: number, max: number): ValidationResult {
  if (typeof value !== 'number' || isNaN(value)) {
    return { isValid: false, error: 'Value must be a number' };
  }
  if (value < min || value > max) {
    return { isValid: false, error: `Value must be between ${min} and ${max}` };
  }
  return { isValid: true };
}

/**
 * Validates if a string is not empty
 * @param value - String to validate
 * @param fieldName - Name of field for error message
 * @returns Validation result
 */
export function validateNonEmpty(value: string, fieldName = 'Field'): ValidationResult {
  if (typeof value !== 'string' || value.trim().length === 0) {
    return { isValid: false, error: `${fieldName} cannot be empty` };
  }
  return { isValid: true };
}

/**
 * Validates if a string matches an email pattern
 * @param email - Email to validate
 * @returns Validation result
 */
export function validateEmail(email: string): ValidationResult {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return { isValid: false, error: 'Invalid email format' };
  }
  return { isValid: true };
}

/**
 * Validates if a date string is valid and in future (or current)
 * @param dateString - ISO date string
 * @returns Validation result
 */
export function validateFutureDate(dateString: string): ValidationResult {
  try {
    const date = new Date(dateString);
    if (isNaN(date.getTime())) {
      return { isValid: false, error: 'Invalid date format' };
    }
    if (date < new Date()) {
      return { isValid: false, error: 'Date must be in the future' };
    }
    return { isValid: true };
  } catch {
    return { isValid: false, error: 'Invalid date' };
  }
}

/**
 * Validates if a date string is valid (past or future)
 * @param dateString - ISO date string
 * @returns Validation result
 */
export function validateDate(dateString: string): ValidationResult {
  try {
    const date = new Date(dateString);
    if (isNaN(date.getTime())) {
      return { isValid: false, error: 'Invalid date format' };
    }
    return { isValid: true };
  } catch {
    return { isValid: false, error: 'Invalid date' };
  }
}

/**
 * Validates date range (start before end)
 * @param startDate - Start date ISO string
 * @param endDate - End date ISO string
 * @returns Validation result
 */
export function validateDateRange(startDate: string, endDate: string): ValidationResult {
  const startValidation = validateDate(startDate);
  if (!startValidation.isValid) {
    return startValidation;
  }

  const endValidation = validateDate(endDate);
  if (!endValidation.isValid) {
    return endValidation;
  }

  const start = new Date(startDate);
  const end = new Date(endDate);

  if (start >= end) {
    return { isValid: false, error: 'Start date must be before end date' };
  }

  return { isValid: true };
}

/**
 * Validates if a string has minimum length
 * @param value - String to validate
 * @param minLength - Minimum required length
 * @param fieldName - Name of field for error message
 * @returns Validation result
 */
export function validateMinLength(value: string, minLength: number, fieldName = 'Field'): ValidationResult {
  if (value.length < minLength) {
    return {
      isValid: false,
      error: `${fieldName} must be at least ${minLength} characters`,
    };
  }
  return { isValid: true };
}

/**
 * Validates if a string has maximum length
 * @param value - String to validate
 * @param maxLength - Maximum allowed length
 * @param fieldName - Name of field for error message
 * @returns Validation result
 */
export function validateMaxLength(value: string, maxLength: number, fieldName = 'Field'): ValidationResult {
  if (value.length > maxLength) {
    return {
      isValid: false,
      error: `${fieldName} must not exceed ${maxLength} characters`,
    };
  }
  return { isValid: true };
}
