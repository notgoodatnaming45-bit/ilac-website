import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-blue-950 text-white px-6 py-12">
      <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-10">
        <div>
          <h2 className="text-3xl font-bold mb-3">I LAC Nutrition</h2>
          <p className="text-blue-100">
            Premium nutritional support for infants, toddlers and mothers.
          </p>
        </div>

        <div>
          <h3 className="font-bold mb-4">Quick Links</h3>
          <div className="space-y-2 text-blue-100">
            <Link href="/about" className="block">About</Link>
            <Link href="/products" className="block">Products</Link>
            <Link href="/distributor" className="block">Distributor</Link>
            <Link href="/contact" className="block">Contact</Link>
          </div>
        </div>

        <div>
          <h3 className="font-bold mb-4">Contact</h3>
          <p className="text-blue-100">AMAN P ENTERPRISES</p>
          <p className="text-blue-100">Karachi, Pakistan</p>
          <p className="text-blue-100">aman.p.enterprises@gmail.com</p>
        </div>
      </div>

      <p className="text-center text-blue-300 text-sm mt-10">
        © 2026 I LAC Nutrition. All rights reserved.
      </p>
    </footer>
  );
}