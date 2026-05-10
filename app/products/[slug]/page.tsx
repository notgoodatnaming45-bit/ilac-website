import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { products } from "@/data/products";
import Disclaimer from "@/components/Disclaimer";

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);

  if (!product) notFound();

  return (
    <main className="bg-white">
      <section className="bg-gradient-to-br from-blue-50 via-white to-blue-100 px-6 py-20">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-blue-700 font-semibold mb-3">{product.age}</p>
            <h1 className="text-5xl font-bold text-blue-950 mb-6">
              {product.name}
            </h1>
            <p className="text-lg text-gray-700 leading-relaxed mb-8">
              {product.description}
            </p>

            <Link
              href="/contact"
              className="bg-blue-900 text-white px-8 py-4 rounded-full font-semibold"
            >
              Product Inquiry
            </Link>
          </div>

          <div className="bg-white rounded-[35px] shadow-2xl p-8">
            <Image
              src={product.image}
              alt={product.name}
              width={550}
              height={550}
              className="w-full object-contain"
            />
          </div>
        </div>
      </section>

      <section className="px-6 py-20 bg-white">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10">
          <div>
            <h2 className="text-3xl font-bold text-blue-950 mb-6">
              Key Benefits
            </h2>

            <div className="space-y-4">
              {product.benefits.map((benefit) => (
                <div key={benefit} className="bg-blue-50 rounded-2xl p-5">
                  <p className="font-semibold text-blue-900">{benefit}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-blue-50 rounded-[30px] p-8">
            <h2 className="text-3xl font-bold text-blue-950 mb-6">
              Product Guidance
            </h2>

            <p className="text-gray-700 mb-4">
              Use product only as directed on the pack or as advised by a
              healthcare professional.
            </p>

            <p className="text-gray-700 mb-4">
              Always prepare feeds with clean utensils and safe water.
            </p>

            <p className="text-gray-700">
              Store in a cool and dry place. Keep the pack properly closed after use.
            </p>
          </div>
        </div>
      </section>

      <Disclaimer />
    </main>
  );
}