/** Joins the name parts that are set (non-empty) with single spaces. */
export function format(first?: string, middle?: string, last?: string): string {
  return (
    (first || '') + (middle ? ` ${middle}` : '') + (last ? ` ${last}` : '')
  );
}
