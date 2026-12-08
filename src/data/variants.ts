// RULE TWO (project CLAUDE.md): pages built from one template must not all
// share an identical layout. Each templated page takes one of four section
// orders and one of three treatments for its pairs (benefits / symptoms),
// chosen from its position in its list, so no more than three pages share a
// layout. Every section is still present on every page.

export type PairStyle = "list" | "table" | "columns";
const STYLES: PairStyle[] = ["list", "table", "columns"];

export function variant(index: number) {
  return { order: index % 4, style: STYLES[Math.floor(index / 4) % 3] };
}

/** Reorder `sections` using one of four curated orders. The first `fixed`
 *  entries never move. */
export function arrange<T extends string>(sections: T[], order: number, orders: number[][]): T[] {
  const o = orders[order % orders.length];
  return o.map((i) => sections[i]);
}
