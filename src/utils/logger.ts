/**
 * Logging utility for development and production debugging
 * Provides structured logging with different severity levels
 */

import { DEBUG_MODE } from '@/constants';

/** Log levels with their priority values */
export enum LogLevel {
  DEBUG = 0,
  INFO = 1,
  WARN = 2,
  ERROR = 3,
}

/** Log entry interface for structured logging */
interface LogEntry {
  timestamp: string;
  level: LogLevel;
  levelName: string;
  message: string;
  data?: unknown;
  error?: Error;
}

/** Color codes for console output */
const COLORS = {
  reset: '\x1b[0m',
  debug: '\x1b[36m', // Cyan
  info: '\x1b[34m', // Blue
  warn: '\x1b[33m', // Yellow
  error: '\x1b[31m', // Red
} as const;

/** Logger class for application-wide logging */
class Logger {
  private isDevelopment = DEBUG_MODE;
  private logs: LogEntry[] = [];
  private maxLogs = 1000;

  /**
   * Create a log entry
   * @param level - Log level
   * @param message - Log message
   * @param data - Additional data
   * @param error - Error object if applicable
   */
  private createLog(
    level: LogLevel,
    message: string,
    data?: unknown,
    error?: Error
  ): LogEntry {
    return {
      timestamp: new Date().toISOString(),
      level,
      levelName: LogLevel[level],
      message,
      data,
      error: error ? { name: error.name, message: error.message, stack: error.stack } : undefined,
    };
  }

  /**
   * Store log entry in memory
   */
  private storeLog(entry: LogEntry): void {
    this.logs.push(entry);
    if (this.logs.length > this.maxLogs) {
      this.logs.shift();
    }
  }

  /**
   * Format log message for console
   */
  private formatConsoleMessage(entry: LogEntry): string[] {
    const color = COLORS[entry.levelName.toLowerCase() as keyof typeof COLORS] || COLORS.reset;
    const prefix = `${color}[${entry.timestamp}] ${entry.levelName}${COLORS.reset}`;
    return [prefix, entry.message];
  }

  /**
   * Log debug message
   * Only visible in development mode
   * @param message - Debug message
   * @param data - Additional data
   */
  debug(message: string, data?: unknown): void {
    const entry = this.createLog(LogLevel.DEBUG, message, data);
    this.storeLog(entry);
    if (this.isDevelopment) {
      console.debug(...this.formatConsoleMessage(entry), data);
    }
  }

  /**
   * Log info message
   * @param message - Info message
   * @param data - Additional data
   */
  info(message: string, data?: unknown): void {
    const entry = this.createLog(LogLevel.INFO, message, data);
    this.storeLog(entry);
    console.info(...this.formatConsoleMessage(entry), data);
  }

  /**
   * Log warning message
   * @param message - Warning message
   * @param data - Additional data
   */
  warn(message: string, data?: unknown): void {
    const entry = this.createLog(LogLevel.WARN, message, data);
    this.storeLog(entry);
    console.warn(...this.formatConsoleMessage(entry), data);
  }

  /**
   * Log error message
   * @param message - Error message
   * @param error - Error object
   * @param data - Additional data
   */
  error(message: string, error?: Error, data?: unknown): void {
    const entry = this.createLog(LogLevel.ERROR, message, data, error);
    this.storeLog(entry);
    console.error(...this.formatConsoleMessage(entry), error, data);
  }

  /**
   * Get all stored logs
   * @returns Array of log entries
   */
  getLogs(): LogEntry[] {
    return [...this.logs];
  }

  /**
   * Get logs filtered by level
   * @param level - Log level to filter by
   * @returns Filtered log entries
   */
  getLogsByLevel(level: LogLevel): LogEntry[] {
    return this.logs.filter((log) => log.level >= level);
  }

  /**
   * Clear all stored logs
   */
  clearLogs(): void {
    this.logs = [];
  }

  /**
   * Export logs as JSON
   * Useful for sending logs to analytics or debugging
   * @returns JSON string of logs
   */
  exportLogs(): string {
    return JSON.stringify(this.logs, null, 2);
  }

  /**
   * Enable or disable development logging
   * @param enabled - Whether to enable logging
   */
  setDevelopmentMode(enabled: boolean): void {
    this.isDevelopment = enabled;
  }
}

// Export singleton instance
export const logger = new Logger();

/**
 * Utility function to track performance of async operations
 * @param operationName - Name of the operation
 * @param asyncFn - Async function to track
 * @returns Result of the async function
 * @example
 * const result = await trackPerformance('fetch-ocean-data', () => fetchOceanData());
 */
export async function trackPerformance<T>(
  operationName: string,
  asyncFn: () => Promise<T>
): Promise<T> {
  const startTime = performance.now();
  logger.debug(`Starting: ${operationName}`);

  try {
    const result = await asyncFn();
    const duration = performance.now() - startTime;
    logger.debug(`Completed: ${operationName}`, { duration: `${duration.toFixed(2)}ms` });
    return result;
  } catch (error) {
    const duration = performance.now() - startTime;
    logger.error(
      `Failed: ${operationName}`,
      error instanceof Error ? error : new Error(String(error)),
      { duration: `${duration.toFixed(2)}ms` }
    );
    throw error;
  }
}

/**
 * Utility function to track performance of sync operations
 * @param operationName - Name of the operation
 * @param syncFn - Sync function to track
 * @returns Result of the sync function
 */
export function trackPerformanceSync<T>(operationName: string, syncFn: () => T): T {
  const startTime = performance.now();
  logger.debug(`Starting: ${operationName}`);

  try {
    const result = syncFn();
    const duration = performance.now() - startTime;
    logger.debug(`Completed: ${operationName}`, { duration: `${duration.toFixed(2)}ms` });
    return result;
  } catch (error) {
    const duration = performance.now() - startTime;
    logger.error(
      `Failed: ${operationName}`,
      error instanceof Error ? error : new Error(String(error)),
      { duration: `${duration.toFixed(2)}ms` }
    );
    throw error;
  }
}

export default logger;
