/** Layout a single nonnegative metric. Bar lengths use the raw metric and a zero baseline. */
export function layoutRanking(rows, order = 'desc') {
  if (!Array.isArray(rows)) throw new TypeError('expected a row array');
  if (order !== 'desc' && order !== 'asc') throw new RangeError('expected asc or desc');
  const ids = new Set();
  const items = [];
  let max = 0;
  for (const row of rows) {
    const { id, value } = row ?? {};
    if (typeof id !== 'string' || !id.trim() || id !== id.trim()) {
      throw new TypeError('expected a nonempty trimmed id');
    }
    if (ids.has(id)) throw new RangeError('duplicate row id');
    if (!Number.isFinite(value) || value < 0) throw new RangeError('expected a finite nonnegative metric');
    ids.add(id);
    max = Math.max(max, value);
    items.push({ id, value });
  }
  // Stable ties use input order. Competition ranking leaves gaps (1, 1, 3).
  items.sort((a, b) => order === 'desc' ? b.value - a.value : a.value - b.value);
  let rank = 0;
  const bars = items.map(({ id, value }, index) => {
    if (index === 0 || items[index - 1].value !== value) rank = index + 1;
    return { id, value, rank, row: index, ratio: max === 0 ? 0 : value / max };
  });
  return { schema: 'ranking/v1', order, max, bars };
}
