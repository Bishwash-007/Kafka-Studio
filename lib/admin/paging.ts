/** Rows per page for every admin list. The list boxes below are sized to hold exactly this many. */
export const PAGE_SIZE = 10;

/** `?page=` → a positive whole number, defaulting to 1. */
export function parsePage(value: string | string[] | undefined) {
  const n = Number(Array.isArray(value) ? value[0] : value);
  return Number.isInteger(n) && n > 0 ? n : 1;
}

export function lastPage(total: number) {
  return Math.max(1, Math.ceil(total / PAGE_SIZE));
}

// Fixed box heights, so a page with 3 rows (or none) is as tall as a full one.
// Resource tables: header h-11 + rows h-14, with 1px dividers between rows and a 1px box border.
export const TABLE_BODY_HEIGHT = `calc(${PAGE_SIZE} * 3.5rem + ${PAGE_SIZE - 1}px)`;
export const TABLE_BOX_HEIGHT = `calc(2.75rem + ${PAGE_SIZE} * 3.5rem + ${PAGE_SIZE + 1}px)`;
// Inbox lists (md and up; rows stack on phones): header h-11 + 1px rule, rows 5.25rem.
export const LIST_BODY_HEIGHT = `calc(${PAGE_SIZE} * 5.25rem + ${PAGE_SIZE - 1}px)`;
export const LIST_BOX_HEIGHT = `calc(2.75rem + 1px + ${PAGE_SIZE} * 5.25rem + ${PAGE_SIZE + 1}px)`;
