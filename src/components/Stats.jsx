export default function Stats() {
  const stats = [
    {
      value: "10K+",
      label: "Professionals Trained For Exceptional Career Success",
    },
    {
      value: "200+",
      label: "Sessions Delivered With Unmatched Learning Excellence",
    },
    {
      value: "5K+",
      label: "Active Learners Engaged In Dynamic Courses",
    },
  ];

  return (
    <section id="stats" className="w-full py-8 bg-gray-100">
      <div className="max-w-6xl mx-auto px-4 text-center">
        
        {/* Heading */}
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
          Our <span className="text-blue-600">Track Record</span>
        </h2>

        <p className="mt-2 text-gray-600">
          The Numbers Behind <span className="text-blue-600">Our Success</span>
        </p>

        {/* Stats Row */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x">
          {stats.map((item, index) => (
            <div key={index} className="py-8 px-6 flex flex-col items-center">
              
              {/* Pill Number */}
              <div className="bg-blue-100 text-blue-600 font-bold px-6 py-2 rounded-full text-lg">
                {item.value}
              </div>

              {/* Label */}
              <p className="mt-4 text-gray-700 max-w-xs leading-relaxed">
                {item.label}
              </p>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}