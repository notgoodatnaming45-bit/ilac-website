export default function SectionTitle({
  label,
  title,
  text,
}: {
  label?: string;
  title: string;
  text?: string;
}) {
  return (
    <div className="text-center mb-14">
      {label && <p className="text-blue-700 font-semibold mb-3">{label}</p>}
      <h2 className="text-4xl md:text-5xl font-bold text-blue-950 mb-4">
        {title}
      </h2>
      {text && <p className="text-gray-600 max-w-2xl mx-auto text-lg">{text}</p>}
    </div>
  );
}