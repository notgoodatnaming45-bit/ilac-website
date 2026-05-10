import SectionTitle from "@/components/SectionTitle";

export default function AboutPage() {
  return (
    <main className="bg-white px-6 py-20">
      <div className="max-w-6xl mx-auto">
        <SectionTitle
          label="About I LAC"
          title="Trusted Nutrition for Growing Families"
          text="A modern nutrition brand focused on infants, growing children and mothers."
        />

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              title: "Our Mission",
              text: "To provide premium nutrition support for families with care, clarity and confidence.",
            },
            {
              title: "Our Vision",
              text: "To build I LAC as a trusted nutrition brand with international presentation and strong family values.",
            },
            {
              title: "Our Promise",
              text: "Clear product information, quality focus and professional customer support.",
            },
          ].map((item) => (
            <div key={item.title} className="bg-blue-50 rounded-[30px] p-8">
              <h2 className="text-2xl font-bold text-blue-900 mb-3">
                {item.title}
              </h2>
              <p className="text-gray-700">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}