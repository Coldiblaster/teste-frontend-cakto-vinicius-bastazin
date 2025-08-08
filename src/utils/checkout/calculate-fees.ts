import { FeeCalculationParams, FeeCalculationResult } from "@/types/checkout-fees";

const PIX_TAX_RATE = 0;
const CARD_TAX_RATE_ONE_SHOT = 0.0399;
const CARD_BASE_RATE = 0.0499;
const CARD_EXTRA_PER_INSTALLMENT = 0.02;
const MAX_INSTALLMENTS = 12;

export function calculateFees({
  value,
  method,
  installments,
}: FeeCalculationParams): FeeCalculationResult {
  if (method === "pix") {
    const fee = value * PIX_TAX_RATE;
    return {
      fee,
      net: value - fee,
      total: value,
      pixSavings: value * CARD_TAX_RATE_ONE_SHOT * MAX_INSTALLMENTS,
    };
  }

  if (installments === 1) {
    const fee = value * CARD_TAX_RATE_ONE_SHOT;
    return {
      fee,
      net: value - fee,
      total: value + fee,
      pixSavings: fee * MAX_INSTALLMENTS,
    };
  }

  const base = value * (1 + CARD_BASE_RATE);
  const extra = base * ((installments - 1) * CARD_EXTRA_PER_INSTALLMENT);
  const totalWithFees = base + extra;
  const fee = totalWithFees - value;

  return {
    fee,
    net: value - fee,
    total: totalWithFees,
    pixSavings: fee * MAX_INSTALLMENTS,
  };
}
