export const formatCurrency = (amount: number): string =>
  new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);

export const capitalize = (str: string) => (str ? str.charAt(0).toUpperCase() + str.slice(1) : "");

export function formatCPF(input: string): string {
  const digits = input.replace(/\D/g, ""); // Apenas números

  if (digits.length === 0) return "";
  if (digits.length > 11)
    return digits.slice(0, 11).replace(/(\d{3})(\d{3})(\d{3})(\d{1,2})/, "$1.$2.$3-$4");
  if (digits.length > 9) return digits.replace(/(\d{3})(\d{3})(\d{3})(\d{1,2})/, "$1.$2.$3-$4");
  if (digits.length > 6) return digits.replace(/(\d{3})(\d{3})(\d{1,3})/, "$1.$2.$3");
  if (digits.length > 3) return digits.replace(/(\d{3})(\d{1,3})/, "$1.$2");
  return digits;
}
