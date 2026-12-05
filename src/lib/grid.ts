/**
 * How many columns the home page's services grid has from 1024px up when it
 * is a plain grid (spec section 6.1): four for eight cards, three for five or
 * six, and whatever leaves no lonely card for fewer.
 */
export function serviceGridColumns(count: number): 2 | 3 | 4 {
  if (count <= 2) return 2;
  if (count === 3 || count === 5 || count === 6) return 3;
  return 4;
}

/**
 * From this many services the grid leads with one large card: two columns
 * wide from 640px, and two rows deep as well from 1024px. With fewer, a large
 * card would leave holes, so the grid stays plain.
 */
export const LEAD_CARD_FROM = 5;

/** Whether the services grid leads with a large card. */
export function hasLeadCard(count: number): boolean {
  return count >= LEAD_CARD_FROM;
}

/**
 * How many columns the last card takes so that the grid ends with a full
 * row: in the two-column grid from 640px, and in the four-column grid from
 * 1024px, where the large card takes four of the cells.
 */
export function lastCardSpan(count: number): { sm: 1 | 2; lg: 1 | 2 | 3 | 4 } {
  if (!hasLeadCard(count)) return { sm: 1, lg: 1 };

  const small = count - 1;
  const leftOver = (4 + small) % 4;
  return {
    sm: small % 2 === 1 ? 2 : 1,
    lg: leftOver === 0 ? 1 : ((4 - leftOver + 1) as 2 | 3 | 4),
  };
}

/**
 * How many of two columns each card takes when some cards must be wide and
 * the rest sit in pairs. A narrow card with no partner, because the next card
 * is wide or there is none, is widened so that no row has a hole in it.
 */
export function pairedSpans(wide: boolean[]): (1 | 2)[] {
  const spans: (1 | 2)[] = [];
  let index = 0;
  while (index < wide.length) {
    const hasPartner = index + 1 < wide.length && !wide[index + 1];
    if (!wide[index] && hasPartner) {
      spans.push(1, 1);
      index += 2;
    } else {
      spans.push(2);
      index += 1;
    }
  }
  return spans;
}

/**
 * The notices list (spec section 6.4) is a grid of two columns from 768px and
 * of three from 1024px. On its first page the newest notice leads, in a card
 * two columns wide. This gives the columns the lead card and the last card
 * take, so that the grid ends in a full row at both widths. A lead card that
 * is the only notice takes the whole row.
 */
export function noticeGridSpans(
  count: number,
  hasLead: boolean,
): { lead: { lg: 2 | 3 }; last: { md: 1 | 2; lg: 1 | 2 | 3 } } {
  if (count <= 0) return { lead: { lg: 2 }, last: { md: 1, lg: 1 } };
  if (hasLead && count === 1) {
    return { lead: { lg: 3 }, last: { md: 1, lg: 1 } };
  }

  const others = hasLead ? count - 1 : count;
  // The lead card takes two of the three cells in its row.
  const leftOver = (count + (hasLead ? 1 : 0)) % 3;
  return {
    lead: { lg: 2 },
    last: {
      md: others % 2 === 1 ? 2 : 1,
      lg: leftOver === 0 ? 1 : leftOver === 1 ? 3 : 2,
    },
  };
}
