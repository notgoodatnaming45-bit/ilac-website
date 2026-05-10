import Image from "next/image";
import Link from "next/link";

type Props = {
  slug: string;
  name: string;
  age: string;
  image: string;
  short: string;
};

export default function ProductCard({ slug, name, age, image, short }: Props) {
  return (
    <Link href={`/products/${slug}`}>
      <div className="bg-white rounded-[30px] shadow-md p-8 text-center hover:shadow-2xl hover:-translate-y-2 transition duration-300 h-full">
        <Image
          src={image}
          alt={name}
          width={320}
          height={320}
          className="h-60 w-full object-contain mb-5"
        />

        <h3 className="text-2xl font-bold text-blue-950">{name}</h3>
        <p className="text-sm text-blue-700 font-semibold my-3">{age}</p>
        <p className="text-gray-600 leading-relaxed">{short}</p>
      </div>
    </Link>
  );
}