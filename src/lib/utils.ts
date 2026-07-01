import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Merges and combines class names while handling Tailwind CSS conflicts
 * 
 * This utility function combines clsx for conditional class handling with
 * tailwind-merge to intelligently merge conflicting Tailwind classes,
 * ensuring only the last specified class is applied for conflicting utilities.
 * 
 * @param inputs - Class names (strings, arrays, or objects with boolean values)
 * @returns Merged class string with resolved Tailwind conflicts
 * 
 * @example
 * // Basic usage
 * cn('px-2', 'px-4') // Returns 'px-4'
 * 
 * @example
 * // With conditional classes
 * cn(
 *   'p-4',
 *   isActive && 'bg-blue-500',
 *   !isActive && 'bg-gray-200'
 * )
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}
