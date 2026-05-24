export const formatCurrency = (amount: number, currency = '€'): string => {
  return `${currency}${Math.abs(amount).toFixed(2)}`;
};

export const formatCurrencySigned = (amount: number, currency = '€'): string => {
  const sign = amount >= 0 ? '+' : '-';
  return `${sign}${currency}${Math.abs(amount).toFixed(2)}`;
};
