export default function ContactPage() {
  return (
    <main className="bg-blue-50 px-6 py-20">
      <div className="max-w-5xl mx-auto bg-white rounded-[35px] shadow-lg p-8 md:p-12">
        <p className="text-blue-700 font-semibold mb-3">Contact I LAC</p>

        <h1 className="text-5xl font-bold text-blue-950 mb-5">
          Get in Touch
        </h1>

        <p className="text-gray-600 text-lg mb-10">
          For product information, distributor opportunities and business
          inquiries, please contact the I LAC Nutrition team.
        </p>

        <div className="grid md:grid-cols-2 gap-10">
          <div className="space-y-5 text-gray-800">
            <p><strong>Company:</strong> AMAN P ENTERPRISES</p>
            <p><strong>Brand:</strong> I LAC Nutrition</p>
            <p><strong>Location:</strong> Karachi, Pakistan</p>
            <p><strong>Email:</strong> aman.p.enterprises@gmail.com</p>
            <p><strong>WhatsApp:</strong> +92 300 1234567</p>
          </div>

          <form className="grid gap-4">
            <input className="border rounded-xl p-4" placeholder="Your Name" />
            <input className="border rounded-xl p-4" placeholder="Phone / WhatsApp" />
            <input className="border rounded-xl p-4" placeholder="Email" />
            <textarea className="border rounded-xl p-4 h-32" placeholder="Message" />
            <button className="bg-blue-900 text-white px-6 py-4 rounded-xl font-semibold">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}