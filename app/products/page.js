import { products } from "@/data/products";
import ProductCard from "@/components/ProductCard";
import SectionTitle from "@/components/SectionTitle";
import Disclaimer from "@/components/Disclaimer";

export default function ProductsPage() {
  return (
    <main className="bg-blue-50 px-6 py-20">
      <div className="max-w-7xl mx-auto">
        <SectionTitle
          label="I LAC Products"
          title="Premium Nutrition Range"
          text="Explore our product range for infants, toddlers and mothers."
        />

        <div className="grid md:grid-cols-3 gap-8">
          {products.map((product) => (
            <ProductCard key={product.slug} {...product} />
          ))}
        </div>
      </div>

      <div className="mt-20">
        <Disclaimer />
      </div>
    </main>
  );
}