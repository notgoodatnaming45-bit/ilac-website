"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { products } from "@/data/products";
import ProductCard from "@/components/ProductCard";
import SectionTitle from "@/components/SectionTitle";
import CTASection from "@/components/CTASection";
import Disclaimer from "@/components/Disclaimer";

export default function Home() {
  return (
    <main className="bg-white overflow-hidden">
      <section className="bg-gradient-to-br from-blue-50 via-white to-blue-100 px-6 py-20">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }}>
            <div className="inline-block bg-blue-100 text-blue-900 px-5 py-2 rounded-full text-sm font-semibold mb-6">
              Premium Infant & Maternal Nutrition
            </div>

            <h1 className="text-5xl md:text-7xl font-bold text-blue-950 leading-tight mb-6">
              Premium Nutrition for{" "}
              <span className="text-blue-700">Growing Families</span>
            </h1>

            <p className="text-xl text-gray-600 leading-relaxed mb-8 max-w-xl">
              Carefully developed nutritional solutions for infants, toddlers and
              mothers, inspired by trusted family care and international quality
              presentation.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link href="/products" className="bg-blue-900 text-white px-8 py-4 rounded-full font-semibold shadow-lg">
                Explore Products
              </Link>
              <Link href="/contact" className="border-2 border-blue-900 text-blue-900 px-8 py-4 rounded-full font-semibold">
                Contact Us
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7 }}
            className="bg-white rounded-[35px] shadow-2xl p-8"
          >
            <Image
              src="/ilac-mama.png"
              alt="I LAC Nutrition"
              width={550}
              height={550}
              className="w-full object-contain"
              priority
            />
          </motion.div>
        </div>
      </section>

      <section className="bg-white py-14 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {["5+ Products", "Premium Quality", "Family Care", "Trusted Vision"].map((item) => (
            <div key={item}>
              <h3 className="text-3xl font-bold text-blue-900">{item.split(" ")[0]}</h3>
              <p className="text-gray-600 mt-2">{item.replace(item.split(" ")[0], "")}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-blue-50 px-6 py-20">
        <div className="max-w-7xl mx-auto">
          <SectionTitle
            label="Product Range"
            title="Our Nutrition Range"
            text="I LAC offers a carefully designed product range for different stages of family nutrition."
          />

          <div className="grid md:grid-cols-3 gap-8">
            {products.map((product) => (
              <ProductCard key={product.slug} {...product} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20">
        <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-8">
          {[
            "Premature Nutrition",
            "Infant Formula",
            "Growing-Up Formula",
            "Maternal Nutrition",
          ].map((title) => (
            <motion.div
              key={title}
              whileHover={{ y: -8 }}
              className="bg-blue-50 rounded-[30px] p-8 text-center"
            >
              <h3 className="text-xl font-bold text-blue-900 mb-3">{title}</h3>
              <p className="text-gray-600">
                Carefully presented nutrition support with clear guidance and care.
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      <CTASection />
      <Disclaimer />
    </main>
  );
}