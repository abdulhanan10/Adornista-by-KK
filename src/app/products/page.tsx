import Storefront from "@/components/storefront";
import { products } from "@/lib/products";

export default function ProductsPage() {
  return <Storefront products={products} catalogPage />;
}
