import Image from "next/image";

export default function Edge() {
  return (
    <section id="edge" className="w-full py-8 bg-gray-100">
      <div className="max-w-7xl mx-auto px-4 text-center">

        {/* Heading */}
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
          The <span className="text-blue-600">Accredian Edge</span>
        </h2>

        <p className="mt-2 text-gray-600">
          Key Aspects of{" "}
          <span className="text-blue-600">Our Strategic Training</span>
        </p>

        {/* IMAGE STRUCTURE */}
        <div className="mt-8 relative">

          {/* Base Image */}
          <Image
            src="/edge/1.svg"
            alt="Accredian Edge"
            width={1200}
            height={400}
            className="w-full h-auto"
          />

        </div>

      </div>
    </section>
  );
}