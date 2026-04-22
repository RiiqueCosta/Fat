export function buildSequentialNumber(prefix, total) {
  return `${prefix}${String(total + 1).padStart(4, '0')}`;
}
