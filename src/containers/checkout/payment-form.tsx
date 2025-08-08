"use client";

import { CreditCard, Zap } from "lucide-react";
import { useEffect } from "react";
import { useFormContext } from "react-hook-form";

import { Badge } from "@/components/ui/badge";
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";
import type { CheckoutSchema } from "@/schema/checkout-schema";
import { formatCurrency } from "@/utils";
import { calculateFees } from "@/utils/checkout/calculate-fees";

interface PaymentFormProps {
  currentPrice: number;
}

export function PaymentForm({ currentPrice }: PaymentFormProps) {
  const { control, watch, setValue, formState } = useFormContext<CheckoutSchema>();

  const paymentMethod = watch("paymentMethod");
  const installments = watch("installments");

  const isSubmitting = formState.isSubmitting;

  useEffect(() => {
    if (paymentMethod === "pix" && installments !== 1) {
      setValue("installments", 1, { shouldValidate: true });
    }
  }, [paymentMethod, installments, setValue]);

  return (
    <>
      <FormField
        control={control}
        name="paymentMethod"
        render={({ field }) => (
          <FormItem>
            <FormLabel htmlFor="paymentMethodGroup">Forma de pagamento</FormLabel>
            <FormControl>
              <RadioGroup
                id="paymentMethodGroup"
                aria-labelledby="paymentMethodLabel"
                className="space-y-3"
                value={field.value}
                onValueChange={field.onChange}
                disabled={isSubmitting}
              >
                <FormItem>
                  <label
                    htmlFor="pix"
                    className={cn(
                      "flex cursor-pointer items-center space-x-3 rounded-xl border-2 p-4 transition-all duration-300",
                      field.value === "pix"
                        ? "border-green-500 bg-green-50 shadow-green-200/50 dark:border-green-400 dark:bg-green-950/20"
                        : "border-border hover:border-green-300 dark:hover:border-green-600"
                    )}
                  >
                    <RadioGroupItem
                      value="pix"
                      id="pix"
                      className="pix-radio"
                      disabled={isSubmitting}
                    />
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <span className="text-foreground font-medium">PIX</span>
                        <Badge
                          className={cn(
                            "bg-green-800 font-semibold text-white transition-all duration-200",
                            field.value === "pix" && "scale-105 shadow-lg"
                          )}
                          aria-live="polite"
                        >
                          Taxa 0% 🔥
                        </Badge>
                      </div>
                      <p className="text-sm text-gray-600 dark:text-gray-300">
                        Aprovação instantânea
                      </p>
                    </div>
                    <Zap
                      className={cn(
                        "h-5 w-5 text-green-600 transition-all duration-150 dark:text-green-400",
                        field.value === "pix" && "scale-110 drop-shadow-lg"
                      )}
                    />
                  </label>
                </FormItem>

                <FormItem>
                  <label
                    htmlFor="card"
                    className={cn(
                      "flex cursor-pointer items-center space-x-3 rounded-xl border-2 p-4 transition-all duration-300",
                      field.value === "card"
                        ? "border-primary bg-primary/10 shadow-primary-200/40"
                        : "border-border hover:border-primary/80 dark:hover:border-primary/80"
                    )}
                  >
                    <RadioGroupItem
                      value="card"
                      id="card"
                      className="card-radio"
                      disabled={isSubmitting}
                    />
                    <div className="flex-1">
                      <span className="text-foreground font-medium">Cartão de Crédito</span>
                      <p className="text-sm text-gray-600 dark:text-gray-300">
                        Parcelamento disponível
                      </p>
                    </div>
                    <CreditCard
                      className={cn(
                        "text-primary h-5 w-5 transition-transform duration-150",
                        field.value === "card" && "scale-110 drop-shadow-lg"
                      )}
                    />
                  </label>
                </FormItem>
              </RadioGroup>
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />

      {paymentMethod === "card" && (
        <FormField
          control={control}
          name="installments"
          render={({ field }) => (
            <FormItem className="animate-fade-right w-full">
              <FormLabel htmlFor="parcelas">Parcelas</FormLabel>
              <FormControl>
                <Select
                  value={field.value?.toString()}
                  onValueChange={(v) => field.onChange(Number(v))}
                  disabled={isSubmitting}
                >
                  <SelectTrigger
                    id="parcelas"
                    className="focus-visible:ring-primary h-12 w-full transition-colors duration-200 focus-visible:ring-2"
                  >
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {Array.from({ length: 12 }, (_, i) => i + 1).map((num) => {
                      const fees = calculateFees({
                        value: currentPrice,
                        method: "card",
                        installments: num,
                      });
                      const installmentValue = fees.total / num;

                      return (
                        <SelectItem
                          key={num}
                          value={num.toString()}
                          disabled={isSubmitting}
                          className={cn(
                            num === field.value &&
                              "bg-primary/10 text-primary text-xs md:text-sm dark:text-white"
                          )}
                        >
                          {num}x de {formatCurrency(installmentValue)}
                          {num > 1 && (
                            <span className="text-muted-foreground ml-1 text-xs md:text-sm">
                              (Total: {formatCurrency(fees.total)})
                            </span>
                          )}
                        </SelectItem>
                      );
                    })}
                  </SelectContent>
                </Select>
              </FormControl>

              <FormMessage role="alert" />
            </FormItem>
          )}
        />
      )}
    </>
  );
}
