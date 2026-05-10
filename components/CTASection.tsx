import Link from "next/link";

export default function CTASection() {
  return (
    <section className="bg-blue-900 px-6 py-20 text-white">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-4xl font-bold mb-5">Become an I LAC Distributor</h2>
        <p className="text-blue-100 max-w-2xl mx-auto mb-8">
          We welcome distributor inquiries across Pakistan for our premium infant,
          toddler and maternal nutrition range.
        </p>
        <Link
          href="/distributor"
          className="bg-white text-blue-900 px-8 py-4 rounded-full font-semibold"
        >
          Apply for Distribution
        </Link>
      </div>
    </section>
  );
}