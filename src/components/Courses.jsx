import Image from "next/image";

export default function Courses() {
  const courses = [
    {
      title: "Program Specific",
      desc: "Certificate, Executive, Post Graduate Certificate",
      img: "/courses/program.webp",
    },
    {
      title: "Industry Specific",
      desc: "IT, Healthcare, Retail, Finance, Education, Manufacturing",
      img: "/courses/industry.webp",
    },
    {
      title: "Topic Specific",
      desc: "Machine Learning, Design, Analytics, Cybersecurity, Cloud",
      img: "/courses/topic.webp",
    },
    {
      title: "Level Specific",
      desc: "Senior Leadership, Mid-Career Professionals, Freshers",
      img: "/courses/level.webp",
    },
  ];

  return (
    <section id="courses" className="w-full py-8 bg-gray-100">
      <div className="max-w-7xl mx-auto px-4 text-center">

        {/* Heading */}
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
          Tailored <span className="text-blue-600">Course Segmentation</span>
        </h2>

        <p className="mt-2 text-gray-600">
          Explore <span className="text-blue-600">Custom-fit Courses</span> Designed to Address Every Professional Focus
        </p>

        {/* Cards */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">

          {courses.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition"
            >
              {/* Image */}
              <div className="relative w-full h-44">
                <Image
                  src={item.img}
                  alt={item.title}
                  fill
                  className="object-cover"
                />
              </div>

              {/* Text */}
              <div className="p-5">
                <h3 className="text-blue-800 font-bold text-lg">
                  {item.title}
                </h3>

                <p className="text-gray-800 text-sm mt-2">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}