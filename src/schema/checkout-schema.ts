import { z } from "zod";

export const checkoutSchema = z.object({
  email: z.email("E-mail inválido"),
  cpf: z
    .string()
    .regex(/^\d{3}\.\d{3}\.\d{3}-\d{2}$|^\d{11}$/, "CPF inválido")
    .refine((cpf) => validateCPF(cpf), { message: "CPF inválido" }),
  paymentMethod: z.enum(["pix", "card"]),
  installments: z.number().int().min(1).max(12),
});

export type CheckoutSchema = z.infer<typeof checkoutSchema>;

function validateCPF(cpf: string): boolean {
  const cleanCPF = cpf.replace(/\D/g, "");
  if (cleanCPF.length !== 11) return false;

  return true;
}
