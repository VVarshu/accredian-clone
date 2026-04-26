import { TrendingUp, ClipboardList, PlayCircle } from "lucide-react";

export default function HowItWorks() {
  return (
    <section id="how" className="w-full py-16 bg-blue-50">
      <div className="max-w-7xl mx-auto px-4 text-center">

        {/* HEADING */}
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
          How We {" "}
          <span className="text-blue-600">Deliver Results</span>{" "}
          That Matter
        </h2>

        {/* SUBTEXT */}
        <p className="mt-3 text-gray-600 text-sm md:text-base">
          A structured three-step approach to{" "}
          <span className="text-blue-600 font-medium">
            skill development
          </span>
        </p>

        {/* CARDS */}
        <div className="mt-12 flex flex-wrap justify-center gap-8 ">

          {/* CARD */}
          {[ 
            {
              icon: <TrendingUp size={40} />,
              title: "Skill Gap Analysis",
              desc: "Assessing skill gaps and developmental needs",
              num: 1,
            },
            {
              icon: <ClipboardList size={40} />,
              title: "Customized Training Plan",
              desc: "Create a tailored roadmap addressing organizational goals",
              num: 2,
            },
            {
              icon: <PlayCircle size={40} />,
              title: "Flexible Program Delivery",
              desc: "Delivering adaptable programs aligned with industry and organizational needs",
              num: 3,
            },
          ].map((item, index) => (
            <div
              key={index}
              className="relative bg-blue-100 rounded-xl p-5 w-[280px] shadow-md hover:shadow-lg hover:-translate-y-1 transition text-center"
            >

              {/* THICK BLUE SIDE LINES */}
              <div className="hidden md:block absolute left-[-8px] top-6 bottom-6 w-[6px] bg-blue-600 rounded-full"></div>
              <div className="hidden md:block absolute right-[-8px] top-6 bottom-6 w-[6px] bg-blue-600 rounded-full"></div>

              {/* NUMBER INSIDE */}
              <div className="absolute top-4 left-4  text-black w-7 h-7 flex items-center justify-center rounded-full font-bold text-sm">
                {item.num}
              </div>

              {/* ICON */}
              <div className="flex justify-center text-blue-600 mb-4 mt-2">
                {item.icon}
              </div>

              {/* TITLE */}
              <h3 className="text-base font-semibold text-gray-900">
                {item.title}
              </h3>

              {/* DESCRIPTION */}
              <p className="mt-2 text-sm text-gray-600 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}