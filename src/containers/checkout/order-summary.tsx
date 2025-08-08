"use client";

import { useFormContext } from "react-hook-form";

import { Card, CardContent } from "@/components/ui/card";
import type { CheckoutSchema } from "@/schema/checkout-schema";
import { formatCurrency } from "@/utils";
import { calculateFees } from "@/utils/checkout/calculate-fees";

interface OrderSummaryProps {
  currentPrice: number;
  producer: string;
}

export function OrderSummary({ currentPrice, producer }: OrderSummaryProps) {
  const { watch } = useFormContext<CheckoutSchema>();

  const paymentMethod = watch("paymentMethod");
  const installments = watch("installments");

  const { fee, net, total, pixSavings } = calculateFees({
    value: currentPrice,
    method: paymentMethod,
    installments,
  });

  return (
    <Card className="bg-muted/30 dark:bg-muted/20 border shadow-lg dark:shadow-xl">
      <CardContent className="p-6">
        <h2 className="text-foreground mb-4 text-lg font-semibold">Resumo do pedido</h2>
        <div className="space-y-3">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Produto</span>
            <span className="text-foreground font-medium">{formatCurrency(currentPrice)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Taxa da plataforma</span>
            <span className="font-medium text-green-600 dark:text-green-400">
              {formatCurrency(fee)}
            </span>
          </div>
          <div className="border-t pt-3">
            <div className="flex justify-between text-lg font-bold">
              <span className="text-foreground">Total</span>
              <span className="text-foreground">{formatCurrency(total)}</span>
            </div>
          </div>
          <div className="text-muted-foreground flex justify-between text-sm">
            <span>{producer} recebe</span>
            <span>{formatCurrency(net)}</span>
          </div>

          {paymentMethod === "pix" && pixSavings > 0 && (
            <div className="mt-4 rounded-lg border border-green-200 bg-green-100 p-3 dark:border-green-800 dark:bg-green-950/30">
              <p className="text-xs font-medium text-green-800 md:text-sm dark:text-green-200">
                💰 Economize {formatCurrency(pixSavings)} com PIX!
              </p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
