import Image from "next/image";

export default function Cat() {
  return (
    <section id="cat" className="w-full py-8 bg-gray-100">
      <div className="max-w-7xl mx-auto px-4 text-center">

        {/* Heading */}
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
          The <span className="text-blue-600">CAT Framework</span>
        </h2>

        <p className="mt-2 text-gray-600">
          Our Proven Approach to{" "}
          <span className="text-blue-600">Learning Excellence</span>
        </p>

        {/* IMAGE STRUCTURE */}
        <div className="mt-8 flex justify-center">
            <div className="w-[1000px] md:w-[1000px]">
            <Image
                src="/edge/cat.svg"
                alt="CAT Framework"
                width={700}
                height={250}
                className="w-full h-auto"
            />
            </div>
        </div>

      </div>
    </section>
  );
}