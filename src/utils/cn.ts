import { clsx } from "clsx";
import type { ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Merges class names using clsx and tailwind-merge.
 * This utility allows for conditional class names and ensures Tailwind CSS classes 
 * are merged correctly without conflicts.
 * 
 * @param inputs - An array of class values (strings, objects, arrays) to be merged.
 * @returns A single string of merged class names.
 */
export function cn(...inputs: ClassValue[]): string {
    return twMerge(clsx(inputs));
}