export function formatCurrency(value) {
  return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value || 0);
}

export function toDateInputValue(date = new Date()) {
  return new Date(date).toISOString().slice(0, 10);
}
