export default function Hero() {
  return (
    <section className="w-full bg-gray-100 py-12">
      <div className="max-w-7xl mx-auto px-4">
        
        {/* Card Container */}
        <div className="bg-[#e9eff5] rounded-2xl p-8 md:p-12 flex flex-col md:flex-row items-center gap-10 shadow-md">
          
          {/* Left Content */}
          <div className="flex-1">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
              Next-Gen{" "}
              <span className="text-blue-600">Expertise</span>
              <br />
              For Your{" "}
              <span className="text-blue-600">Enterprise</span>
            </h1>

            <p className="mt-4 text-gray-800 text-lg">
              Cultivate high-performance <br />
              teams through expert learning.
            </p>

            {/* Features Row */}
            <div className="mt-6 flex flex-wrap gap-4 text-sm text-gray-700">
              <span className="flex items-center gap-2">
                ✔ Tailored Solutions
              </span>
              <span className="flex items-center gap-2">
                ✔ Industry Insights
              </span>
              <span className="flex items-center gap-2">
                ✔ Expert Guidance
              </span>
            </div>

            {/* CTA */}
            <button className="mt-6 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition">
              Enquire Now
            </button>
          </div>

          {/* Right Image */}
          <div className="flex-1">
            <img
              src="https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/other/corporate-big-hero-v4.webp"
              alt="people"
              className="w-full rounded-xl"
            />
          </div>

        </div>
      </div>
    </section>
  );
}