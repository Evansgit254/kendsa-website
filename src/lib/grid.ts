/**
 * How many columns the home page's services grid has from 1024px up (spec
 * section 6.1): four for eight cards, three for five or six, and whatever
 * leaves no lonely card for fewer.
 */
export function serviceGridColumns(count: number): 2 | 3 | 4 {
  if (count <= 2) return 2;
  if (count === 3 || count === 5 || count === 6) return 3;
  return 4;
}
