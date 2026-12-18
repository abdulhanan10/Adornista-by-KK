import Storefront from "@/components/storefront";
import { products } from "@/lib/products";

export default function HomePage() {
  return <Storefront products={products} />;
}
