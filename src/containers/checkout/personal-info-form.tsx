"use client";

import { useFormContext } from "react-hook-form";

import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import type { CheckoutSchema } from "@/schema/checkout-schema";
import { formatCPF } from "@/utils";

export function PersonalInfoForm() {
  const { control, formState } = useFormContext<CheckoutSchema>();

  return (
    <>
      <FormField
        control={control}
        name="email"
        render={({ field }) => (
          <FormItem>
            <FormLabel htmlFor="email">E-mail *</FormLabel>
            <FormControl>
              <Input
                id="email"
                type="email"
                autoComplete="email"
                placeholder="seu-email@email.com"
                {...field}
                disabled={formState.isSubmitting}
              />
            </FormControl>
            <FormMessage role="alert" />
          </FormItem>
        )}
      />

      <FormField
        control={control}
        name="cpf"
        render={({ field }) => (
          <FormItem>
            <FormLabel htmlFor="cpf">CPF *</FormLabel>
            <FormControl>
              <Input
                id="cpf"
                {...field}
                maxLength={14}
                placeholder="000.000.000-00"
                onChange={(e) => {
                  field.onChange(formatCPF(e.target.value));
                }}
                disabled={formState.isSubmitting}
              />
            </FormControl>
            <FormMessage role="alert" />
          </FormItem>
        )}
      />
    </>
  );
}
