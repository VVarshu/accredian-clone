import { Lightbulb, Brain, Users, BarChart3, Settings, Globe, CreditCard } from "lucide-react";

export default function Domain() {
  const domains = [
    { title: "Product & Innovation Hub", icon: <Lightbulb size={56} /> },
    { title: "Gen-AI Mastery", icon: <Brain size={56} /> },
    { title: "Leadership Elevation", icon: <Users size={56} /> },
    { title: "Tech & Data Insights", icon: <BarChart3 size={56} /> },
    { title: "Operations Excellence", icon: <Settings size={56} /> },
    { title: "Digital Enterprise", icon: <Globe size={56} /> },
    { title: "Fintech Innovation Lab", icon: <CreditCard size={56} /> },
  ];

  return (
    <section id="domain" className="w-full py-8 bg-gray-100">
      <div className="max-w-6xl mx-auto px-4 text-center">

        {/* Heading */}
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
          Our <span className="text-blue-600">Domain Expertise</span>
        </h2>

        <p className="mt-2 text-gray-600">
          <span className="text-blue-600">Specialized Programs</span> Designed to Fuel Innovation
        </p>

        {/* Cards */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">

          {domains.map((item, index) => (
            <div
                key={index}
                        className={`bg-white rounded-xl shadow-md p-4 flex flex-col items-center justify-center hover:shadow-lg hover:-translate-y-1 transition
                        ${index === domains.length - 1 ? "md:col-start-2" : ""}`}
                >
                <div className="text-blue-600 mb-1">
                    {item.icon}
                </div>

                <h3 className="font-semibold text-gray-900 text-center">
                    {item.title}
                </h3>
            </div>
        ))}

        </div>

      </div>
    </section>
  );
}