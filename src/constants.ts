/**
 * Application-wide constants
 * Centralized configuration for magic numbers, timeouts, limits, and feature flags
 */

// ============================================================================
// API Configuration
// ============================================================================

/** Base URL for API requests */
export const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

/** API request timeout in milliseconds */
export const API_TIMEOUT = parseInt(import.meta.env.VITE_API_TIMEOUT || '5000', 10);

/** Maximum number of retries for failed API requests */
export const API_MAX_RETRIES = 3;

/** Delay between API request retries in milliseconds */
export const API_RETRY_DELAY = 1000;

// ============================================================================
// Animation Configuration
// ============================================================================

/** Enable/disable all animations */
export const ENABLE_ANIMATIONS = import.meta.env.VITE_ENABLE_ANIMATIONS !== 'false';

/** Enable/disable 3D visualization */
export const ENABLE_3D_VISUALIZATION = import.meta.env.VITE_ENABLE_3D_VISUALIZATION !== 'false';

/** Default animation duration in milliseconds */
export const ANIMATION_DURATION = 300;

/** Page transition duration in milliseconds */
export const PAGE_TRANSITION_DURATION = 500;

/** Smooth scroll duration in milliseconds */
export const SCROLL_DURATION = 1500;

// ============================================================================
// Ocean Data Constraints
// ============================================================================

/** Maximum ocean depth in meters (Mariana Trench) */
export const MAX_OCEAN_DEPTH = 11000;

/** Minimum ocean depth in meters (surface) */
export const MIN_OCEAN_DEPTH = 0;

/** Maximum valid temperature in Celsius */
export const MAX_TEMPERATURE = 50;

/** Minimum valid temperature in Celsius */
export const MIN_TEMPERATURE = -2;

/** Maximum valid salinity in PSU (Practical Salinity Units) */
export const MAX_SALINITY = 40;

/** Minimum valid salinity in PSU */
export const MIN_SALINITY = 0;

// ============================================================================
// UI Configuration
// ============================================================================

/** Default theme setting */
export const DEFAULT_THEME = import.meta.env.VITE_DEFAULT_THEME || 'dark';

/** Breakpoint for mobile devices in pixels */
export const MOBILE_BREAKPOINT = 768;

/** Breakpoint for tablet devices in pixels */
export const TABLET_BREAKPOINT = 1024;

/** Breakpoint for desktop devices in pixels */
export const DESKTOP_BREAKPOINT = 1280;

/** Toast notification duration in milliseconds */
export const TOAST_DURATION = 5000;

/** Modal animation duration in milliseconds */
export const MODAL_ANIMATION_DURATION = 300;

// ============================================================================
// Pagination
// ============================================================================

/** Default items per page for data tables */
export const DEFAULT_PAGE_SIZE = 10;

/** Maximum items per page */
export const MAX_PAGE_SIZE = 100;

/** Minimum items per page */
export const MIN_PAGE_SIZE = 5;

// ============================================================================
// Cache Configuration
// ============================================================================

/** Cache duration for ocean data in minutes */
export const DATA_CACHE_DURATION = 15;

/** Cache duration for historical data in minutes */
export const HISTORY_CACHE_DURATION = 60;

/** Cache duration for user preferences in minutes */
export const PREFERENCE_CACHE_DURATION = 1440; // 24 hours

// ============================================================================
// Rate Limiting
// ============================================================================

/** Maximum API requests per minute */
export const RATE_LIMIT_REQUESTS = 100;

/** Time window for rate limiting in milliseconds */
export const RATE_LIMIT_WINDOW = 60000; // 1 minute

// ============================================================================
// Debugging
// ============================================================================

/** Enable debug logging */
export const DEBUG_MODE = import.meta.env.VITE_DEBUG === 'true';

/** Analytics tracking ID */
export const ANALYTICS_ID = import.meta.env.VITE_ANALYTICS_ID || '';

// ============================================================================
// Coordinate Constraints
// ============================================================================

/** Minimum valid latitude */
export const MIN_LATITUDE = -90;

/** Maximum valid latitude */
export const MAX_LATITUDE = 90;

/** Minimum valid longitude */
export const MIN_LONGITUDE = -180;

/** Maximum valid longitude */
export const MAX_LONGITUDE = 180;

// ============================================================================
// Data Update Intervals
// ============================================================================

/** Interval for real-time data updates in milliseconds */
export const REAL_TIME_UPDATE_INTERVAL = 30000; // 30 seconds

/** Interval for hourly data refresh in milliseconds */
export const HOURLY_UPDATE_INTERVAL = 3600000; // 1 hour

/** Interval for daily data refresh in milliseconds */
export const DAILY_UPDATE_INTERVAL = 86400000; // 24 hours

// ============================================================================
// Error Messages
// ============================================================================

export const ERROR_MESSAGES = {
  INVALID_COORDINATES: 'Invalid latitude or longitude coordinates',
  DATA_NOT_AVAILABLE: 'No data available for the requested location',
  API_ERROR: 'Failed to fetch data from API',
  TIMEOUT: 'Request timed out',
  NETWORK_ERROR: 'Network connection failed',
  AUTH_REQUIRED: 'Authentication is required',
  INVALID_INPUT: 'Invalid input provided',
} as const;

// ============================================================================
// Success Messages
// ============================================================================

export const SUCCESS_MESSAGES = {
  DATA_LOADED: 'Data loaded successfully',
  SAVED: 'Changes saved successfully',
  DELETED: 'Item deleted successfully',
  UPDATED: 'Item updated successfully',
} as const;
