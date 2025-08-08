import { Checkout } from "@/containers/checkout";
import { mockProduct } from "@/mock/mock-product";

export default function CheckoutPage() {
  return <Checkout product={mockProduct} />;
}
