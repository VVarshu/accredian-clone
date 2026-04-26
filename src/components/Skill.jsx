import { CheckCircle, XCircle, GraduationCap, Briefcase } from "lucide-react";
import Image from "next/image";

export default function Skill() {
  return (
    <>
      {/* EXISTING EDGE CONTENT ABOVE */}

      {/* NEW SECTION */}
      <section className="w-full py-8 bg-gray-100">
        <div className="max-w-7xl mx-auto px-4">

          <div className="bg-blue-600 rounded-2xl p-8 md:p-12 flex flex-col md:flex-row items-center gap-10">

            {/* LEFT SIDE */}
            <div className="flex-1 text-white">
              <p className="text-sm opacity-80">Who Should Join?</p>

              <h2 className="text-3xl md:text-4xl font-bold mt-2">
                Strategic Skill Enhancement
              </h2>

              {/* IMAGE */}
              <div className="mt-6">
                <Image
                  src="/edge/people.png"
                  alt="people"
                  width={300}
                  height={300}
                  className="object-contain"
                />
              </div>
            </div>

            {/* RIGHT SIDE */}
            <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-y-10 gap-x-12 text-white">

  {/* Card */}
  <div className="flex items-start gap-4">
    <CheckCircle size={34} className="mt-1" />
    <div>
      <h3 className="text-lg md:text-xl font-semibold leading-tight">
        Tech Professionals
      </h3>
      <p className="text-sm md:text-[15px] opacity-80 mt-1 leading-relaxed">
        Enhance expertise, embrace tech, drive innovation.
      </p>
    </div>
  </div>

  <div className="flex items-start gap-4">
    <XCircle size={34} className="mt-1" />
    <div>
      <h3 className="text-lg md:text-xl font-semibold leading-tight">
        Non-Tech Professionals
      </h3>
      <p className="text-sm md:text-[15px] opacity-80 mt-1 leading-relaxed">
        Adapt digitally, collaborate in tech environments.
      </p>
    </div>
  </div>

  <div className="flex items-start gap-4">
    <GraduationCap size={34} className="mt-1" />
    <div>
      <h3 className="text-lg md:text-xl font-semibold leading-tight">
        Emerging Professionals
      </h3>
      <p className="text-sm md:text-[15px] opacity-80 mt-1 leading-relaxed">
        Develop powerful skills for rapid career growth.
      </p>
    </div>
  </div>

  <div className="flex items-start gap-4">
    <Briefcase size={34} className="mt-1" />
    <div>
      <h3 className="text-lg md:text-xl font-semibold leading-tight">
        Senior Professionals
      </h3>
      <p className="text-sm md:text-[15px] opacity-80 mt-1 leading-relaxed">
        Strengthen leadership, enhance strategic decisions.
      </p>
    </div>
  </div>

</div>

           

          </div>

        </div>
      </section>
    </>
  );
}