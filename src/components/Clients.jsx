import Image from "next/image";

export default function Clients() {
  const clients = [
    { name: "Reliance", logo: "/logos/reliance.png" },
    { name: "HCL", logo: "/logos/hcl.png" },
    { name: "IBM", logo: "/logos/ibm.png" },
    { name: "IRF", logo: "/logos/irf.png" },
    { name: "ADP", logo: "/logos/adp.svg" },
    { name: "Bayer", logo: "/logos/bayer.svg" },
  ];

  return (
    <section id="clients" className="w-full py-8 bg-gray-100">
      <div className="max-w-6xl mx-auto px-4 text-center">
        
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
          Our Proven <span className="text-blue-600">Partnerships</span>
        </h2>

        <p className="mt-2 text-gray-600">
          Successful Collaborations With the{" "}
          <span className="text-blue-600">Industry’s Best</span>
        </p>

        <div className="mt-12 flex flex-wrap justify-center items-center gap-12">
          {clients.map((client, index) => (
            <div key={index} className="">
              <Image
                src={client.logo}
                alt={client.name}
                width={120}
                height={60}
                className="object-contain"
              />
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}