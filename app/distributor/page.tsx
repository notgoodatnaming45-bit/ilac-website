export default function DistributorPage() {
  return (
    <main className="bg-blue-50 px-6 py-20">
      <div className="max-w-5xl mx-auto bg-white rounded-[35px] shadow-lg p-8 md:p-12">
        <p className="text-blue-700 font-semibold mb-3">Distributor Inquiry</p>

        <h1 className="text-5xl font-bold text-blue-950 mb-5">
          Partner with I LAC Nutrition
        </h1>

        <p className="text-gray-600 text-lg mb-10">
          We are inviting serious distributors for I LAC Nutrition products
          across Pakistan. Submit your details and our team will contact you.
        </p>

        <form className="grid gap-4">
          <input className="border rounded-xl p-4" placeholder="Business Name" />
          <input className="border rounded-xl p-4" placeholder="Contact Person" />
          <input className="border rounded-xl p-4" placeholder="City / Area" />
          <input className="border rounded-xl p-4" placeholder="Phone / WhatsApp" />
          <textarea
            className="border rounded-xl p-4 h-32"
            placeholder="Tell us about your distribution experience"
          />
          <button className="bg-blue-900 text-white px-6 py-4 rounded-xl font-semibold">
            Submit Inquiry
          </button>
        </form>
      </div>
    </main>
  );
}