export type PaymentMethod = "pix" | "card";

export interface FeeCalculationParams {
  value: number;
  method: PaymentMethod;
  installments: number;
}

export interface FeeCalculationResult {
  fee: number;
  net: number;
  total: number;
  pixSavings: number;
}
