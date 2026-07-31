import { CurrencyCode, CURRENCIES } from "../types";

/**
 * Formats a fee given standard INR/USD base values into the target selected currency.
 */
export function formatFee(amount: number, currency?: CurrencyCode | string): string {
  const code = (currency && currency in CURRENCIES ? (currency as CurrencyCode) : "USD");
  const config = CURRENCIES[code] || CURRENCIES.USD;
  
  // If base amount is stored as INR (e.g. 700 INR = ~$8.4 USD), normalize then convert
  let amountInUSD = amount;
  if (amount > 200) {
    // Treat as INR base
    amountInUSD = amount / 83.5;
  }

  const converted = amountInUSD * config.rateToUSD;

  if (code === "INR") {
    return `${config.symbol}${Math.round(converted)}`;
  } else if (code === "USD" || code === "EUR" || code === "GBP") {
    return `${config.symbol}${converted.toFixed(0)}`;
  } else {
    return `${config.symbol} ${converted.toFixed(0)}`;
  }
}


