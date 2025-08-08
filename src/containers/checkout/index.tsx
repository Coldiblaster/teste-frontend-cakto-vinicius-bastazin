"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { Check, Shield } from "lucide-react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import { ModeToggle } from "@/components/theme/theme-toggle";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Form } from "@/components/ui/form";
import { CheckoutSchema, checkoutSchema } from "@/schema/checkout-schema";
import { Product } from "@/types/product";

import { OrderSummary } from "./order-summary";
import { PaymentForm } from "./payment-form";
import { PersonalInfoForm } from "./personal-info-form";
import { ProductHeader } from "./product-header";

interface CheckoutProps {
  product: Product;
}

export function Checkout({ product }: CheckoutProps) {
  const { name, originalPrice, currentPrice, producer, format, deliveryTime } = product;

  const form = useForm<CheckoutSchema>({
    resolver: zodResolver(checkoutSchema),
    mode: "onChange",
    defaultValues: {
      email: "",
      cpf: "",
      paymentMethod: "pix",
      installments: 1,
    },
  });

  const isFormValid = form.formState.isValid && !form.formState.isSubmitting;
  const onSubmit = async (data: CheckoutSchema) => {
    if (data.installments < 1 || data.installments > 12) {
      form.setError("installments", { message: "Número de parcelas inválido." });
      return;
    }

    try {
      await new Promise((resolve) => setTimeout(resolve, 2000));
      toast.success("🎉 Compra finalizada!", {
        description: "Você receberá o acesso por e-mail em instantes.",
      });
      form.reset();
    } catch {
      toast.error("Falha ao processar pagamento. Tente novamente.");
    }
  };

  return (
    <div className="from-background to-muted/20 dark:from-background dark:to-muted/10 min-h-screen bg-gradient-to-br p-4">
      <div className="mx-auto max-w-md space-y-6">
        <div className="mb-2 flex items-center justify-between">
          <div className="text-muted-foreground text-sm">Checkout Seguro</div>
          <ModeToggle />
        </div>

        <ProductHeader
          name={name}
          originalPrice={originalPrice}
          currentPrice={currentPrice}
          producer={producer}
          format={format}
          deliveryTime={deliveryTime}
        />

        <Card className="border shadow-lg dark:shadow-xl">
          <CardContent className="space-y-4 p-6">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4" autoComplete="off">
                <h2 className="text-foreground mb-4 text-lg font-semibold">Seus dados</h2>
                <PersonalInfoForm />
                <PaymentForm currentPrice={currentPrice} />
                <OrderSummary currentPrice={currentPrice} producer={producer} />

                <Button
                  type="submit"
                  aria-busy={form.formState.isSubmitting}
                  disabled={!isFormValid}
                  className="h-14 w-full bg-gradient-to-r from-green-600 to-green-700 text-lg font-semibold shadow-lg hover:from-green-700 hover:to-green-800 disabled:cursor-not-allowed disabled:opacity-50 dark:from-green-500 dark:to-green-600 dark:hover:from-green-600 dark:hover:to-green-700"
                >
                  {form.formState.isSubmitting ? (
                    <div className="flex items-center gap-2">
                      <div className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
                      Processando...
                    </div>
                  ) : (
                    <div className="flex items-center gap-2">
                      <Check className="h-5 w-5" />
                      Finalizar Compra
                    </div>
                  )}
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>

        {/* Garantias */}
        <div className="text-muted-foreground flex items-center justify-center gap-6 pt-4 text-sm">
          <div className="flex items-center gap-1">
            <Shield className="h-4 w-4" />
            <span>Compra segura</span>
          </div>
          <div className="flex items-center gap-1">
            <Check className="h-4 w-4" />
            <span>Garantia 7 dias</span>
          </div>
        </div>
      </div>
    </div>
  );
}
