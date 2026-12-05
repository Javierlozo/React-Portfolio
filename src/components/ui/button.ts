/**
 * Shared action-button styles. Two shapes, used everywhere a button appears.
 */

const base =
  "inline-flex items-center justify-center gap-2 h-10 px-4 rounded-md text-[0.9375rem] font-medium border transition-colors duration-150 whitespace-nowrap";

/** Filled ink. One per group, for the action you want taken. */
export const buttonPrimary = `${base} bg-gray-900 text-white border-gray-900 hover:bg-gray-700 hover:border-gray-700 hover:text-white dark:bg-gray-50 dark:text-gray-900 dark:border-gray-50 dark:hover:bg-white dark:hover:text-gray-900`;

/** Outlined. Everything else. */
export const buttonSecondary = `${base} bg-transparent text-content border-gray-300 hover:border-gray-900 hover:text-content dark:border-gray-700 dark:hover:border-gray-300`;

/** Text-only action, for rows of links. */
export const buttonQuiet =
  "inline-flex items-center gap-1.5 text-[0.9375rem] font-medium text-content underline decoration-gray-400 underline-offset-[0.22em] hover:text-accent hover:decoration-current dark:decoration-gray-500";
