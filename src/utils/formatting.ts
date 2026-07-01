/**
 * Formatting utilities for ocean data display
 * Converts raw data into human-readable formats
 */

/**
 * Formats temperature with unit symbol
 * @param celsius - Temperature in Celsius
 * @param decimals - Number of decimal places (default: 1)
 * @returns Formatted temperature string
 * @example
 * formatTemperature(24.567) // "24.6°C"
 * formatTemperature(24.567, 2) // "24.57°C"
 */
export function formatTemperature(celsius: number, decimals = 1): string {
  return `${celsius.toFixed(decimals)}°C`;
}

/**
 * Formats temperature with Fahrenheit conversion
 * @param celsius - Temperature in Celsius
 * @param decimals - Number of decimal places (default: 1)
 * @returns Formatted temperature with both Celsius and Fahrenheit
 * @example
 * formatTemperatureWithFahrenheit(24.567) // "24.6°C (76.3°F)"
 */
export function formatTemperatureWithFahrenheit(celsius: number, decimals = 1): string {
  const fahrenheit = (celsius * 9) / 5 + 32;
  return `${celsius.toFixed(decimals)}°C (${fahrenheit.toFixed(decimals)}°F)`;
}

/**
 * Formats salinity with unit
 * @param psu - Salinity in PSU (Practical Salinity Units)
 * @param decimals - Number of decimal places (default: 2)
 * @returns Formatted salinity string
 * @example
 * formatSalinity(35.245) // "35.25 PSU"
 */
export function formatSalinity(psu: number, decimals = 2): string {
  return `${psu.toFixed(decimals)} PSU`;
}

/**
 * Formats depth with unit
 * @param meters - Depth in meters
 * @returns Formatted depth string
 * @example
 * formatDepth(1000) // "1,000 m"
 * formatDepth(100.5) // "100.5 m"
 */
export function formatDepth(meters: number): string {
  // Use Intl.NumberFormat for locale-aware number formatting
  const formatted = new Intl.NumberFormat('en-US', {
    minimumFractionDigits: 0,
    maximumFractionDigits: meters % 1 === 0 ? 0 : 2,
  }).format(meters);
  return `${formatted} m`;
}

/**
 * Formats depth with alternative units (feet, km)
 * @param meters - Depth in meters
 * @returns Object with formatted depth in multiple units
 * @example
 * formatDepthMultiUnit(1000)
 * // { meters: "1,000 m", feet: "3,281 ft", km: "1.0 km" }
 */
export function formatDepthMultiUnit(meters: number): {
  meters: string;
  feet: string;
  km: string;
} {
  const feet = meters * 3.28084;
  const km = meters / 1000;

  return {
    meters: formatDepth(meters),
    feet: `${new Intl.NumberFormat('en-US', {
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(feet)} ft`,
    km: `${km.toFixed(2)} km`,
  };
}

/**
 * Formats wind speed with unit
 * @param knots - Wind speed in knots
 * @param unit - Output unit: 'knots', 'mph', 'kph', 'mps' (default: 'knots')
 * @returns Formatted wind speed
 * @example
 * formatWindSpeed(15) // "15 knots"
 * formatWindSpeed(15, 'mph') // "17.3 mph"
 * formatWindSpeed(15, 'kph') // "27.8 kph"
 * formatWindSpeed(15, 'mps') // "7.7 m/s"
 */
export function formatWindSpeed(
  knots: number,
  unit: 'knots' | 'mph' | 'kph' | 'mps' = 'knots'
): string {
  const conversions = {
    knots: knots,
    mph: knots * 1.15078,
    kph: knots * 1.852,
    mps: knots * 0.51444,
  };

  const units = {
    knots: 'knots',
    mph: 'mph',
    kph: 'kph',
    mps: 'm/s',
  };

  const value = conversions[unit];
  return `${value.toFixed(1)} ${units[unit]}`;
}

/**
 * Formats wave height with unit
 * @param meters - Wave height in meters
 * @returns Formatted wave height
 * @example
 * formatWaveHeight(1.5) // "1.5 m"
 * formatWaveHeight(0.75) // "0.75 m"
 */
export function formatWaveHeight(meters: number): string {
  return `${meters.toFixed(2)} m`;
}

/**
 * Formats time/duration
 * @param ms - Duration in milliseconds
 * @returns Human-readable duration
 * @example
 * formatDuration(5000) // "5s"
 * formatDuration(125000) // "2m 5s"
 * formatDuration(3665000) // "1h 1m"
 */
export function formatDuration(ms: number): string {
  const seconds = Math.floor(ms / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);

  if (days > 0) {
    return `${days}d ${hours % 24}h`;
  }
  if (hours > 0) {
    return `${hours}h ${minutes % 60}m`;
  }
  if (minutes > 0) {
    return `${minutes}m ${seconds % 60}s`;
  }
  return `${seconds}s`;
}

/**
 * Formats date and time
 * @param date - Date object or ISO string
 * @param includeTime - Whether to include time (default: true)
 * @returns Formatted date string
 * @example
 * formatDateTime(new Date()) // "Jan 15, 2024, 10:30:00 AM"
 * formatDateTime(new Date(), false) // "Jan 15, 2024"
 */
export function formatDateTime(date: Date | string, includeTime = true): string {
  const dateObj = typeof date === 'string' ? new Date(date) : date;

  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: includeTime ? '2-digit' : undefined,
    minute: includeTime ? '2-digit' : undefined,
    second: includeTime ? '2-digit' : undefined,
    hour12: true,
  }).format(dateObj);
}

/**
 * Formats relative time (e.g., "2 hours ago")
 * @param date - Date object or ISO string
 * @returns Relative time string
 * @example
 * formatRelativeTime(new Date(Date.now() - 3600000)) // "1 hour ago"
 */
export function formatRelativeTime(date: Date | string): string {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  const now = new Date();
  const diffMs = now.getTime() - dateObj.getTime();
  const diffSecs = Math.floor(diffMs / 1000);

  if (diffSecs < 60) {
    return `${diffSecs}s ago`;
  }

  const diffMins = Math.floor(diffSecs / 60);
  if (diffMins < 60) {
    return `${diffMins}m ago`;
  }

  const diffHours = Math.floor(diffMins / 60);
  if (diffHours < 24) {
    return `${diffHours}h ago`;
  }

  const diffDays = Math.floor(diffHours / 24);
  if (diffDays < 7) {
    return `${diffDays}d ago`;
  }

  if (diffDays < 365) {
    const diffWeeks = Math.floor(diffDays / 7);
    return `${diffWeeks}w ago`;
  }

  const diffYears = Math.floor(diffDays / 365);
  return `${diffYears}y ago`;
}

/**
 * Formats large numbers with thousand separators
 * @param num - Number to format
 * @param decimals - Number of decimal places (default: 0)
 * @returns Formatted number string
 * @example
 * formatNumber(1234567.89) // "1,234,568"
 * formatNumber(1234567.89, 2) // "1,234,567.89"
 */
export function formatNumber(num: number, decimals = 0): string {
  return new Intl.NumberFormat('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(num);
}

/**
 * Formats percentage
 * @param value - Value between 0-1 or 0-100
 * @param decimals - Number of decimal places (default: 0)
 * @param isDecimal - Whether value is 0-1 (true) or 0-100 (false)
 * @returns Formatted percentage string
 * @example
 * formatPercentage(0.856) // "85.6%"
 * formatPercentage(85.6, 1, false) // "85.6%"
 */
export function formatPercentage(
  value: number,
  decimals = 0,
  isDecimal = true
): string {
  const percentage = isDecimal ? value * 100 : value;
  return `${percentage.toFixed(decimals)}%`;
}

/**
 * Formats latitude/longitude for display
 * @param lat - Latitude
 * @param lon - Longitude
 * @param decimals - Number of decimal places (default: 4)
 * @returns Formatted coordinate string
 * @example
 * formatCoordinates(40.7128, -74.0060) // "40.7128°N, 74.0060°W"
 */
export function formatCoordinates(lat: number, lon: number, decimals = 4): string {
  const latDir = lat >= 0 ? 'N' : 'S';
  const lonDir = lon >= 0 ? 'E' : 'W';
  return `${Math.abs(lat).toFixed(decimals)}°${latDir}, ${Math.abs(lon).toFixed(decimals)}°${lonDir}`;
}
