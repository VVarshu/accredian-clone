"use client";

import { useState } from "react";
import Image from "next/image";

const TESTIMONIALS = [
  {
    id: 1,
    logo: "/logos/adp.svg",
    alt: "ADP Logo",
    text: "We would like to thank Accredian for the wonderful support and the beautiful journey. The team turned our vision into reality with unparalleled dedication, service, and expertise throughout the entire process.",
  },
  {
    id: 2,
    logo: "/logos/bayer.svg",
    alt: "Bayer Logo",
    text: "Accredian's commitment to excellence is unmatched. They consistently go the extra mile to ensure our needs are met and exceeded, providing reliable support and high-quality service every step of the way.",
  },
  {
    id: 3,
    logo: "/logos/reliance.png",
    alt: "Reliance Logo",
    text: "Choosing Accredian for the learning & development of our employees was a beneficial decision. The value derived from the course is immense & their support team is always there to help our employees.",
  },
];

export default function Test() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    if (currentIndex < TESTIMONIALS.length - 2) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const prevSlide = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  return (
    <section  id="test" className="w-full py-8 bg-gray-100">
      <div className="max-w-6xl mx-auto text-center">

        {/* Heading */}
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
          Testimonials from{" "}
          <span className="text-blue-600">Our Partners</span>
        </h2>

        <p className="text-gray-600 mt-2">
          What <span className="text-blue-600">Our Clients</span> Are Saying
        </p>

        {/* Slider */}
        <div className="mt-10 overflow-hidden">
          <div
            className="flex transition-transform duration-500"
            style={{
              transform: `translateX(-${currentIndex * 50}%)`,
            }}
          >
            {TESTIMONIALS.map((item) => (
              <div
                key={item.id}
                className="w-1/2 px-3 flex-shrink-0"
              >
                <div className="bg-white rounded-2xl shadow-md p-6 h-full">

                  {/* Logo */}
                  <div className="flex justify-center mb-4">
                    <Image
                      src={item.logo}
                      alt={item.alt}
                      width={100}
                      height={40}
                      className="object-contain"
                    />
                  </div>

                  {/* Text */}
                  <p className="text-gray-700 text-sm leading-relaxed text-center">
                    {item.text}
                  </p>

                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Controls */}
        <div className="flex justify-center gap-3 mt-8">
            {Array.from({ length: TESTIMONIALS.length - 1 }).map((_, idx) => (
            <button
            key={idx}
              onClick={() => setCurrentIndex(idx)}
            className={`h-2.5 rounded-full transition-all duration-300 ${
              currentIndex === idx
                  ? "bg-blue-600 w-6"
                   : "bg-gray-300 w-2.5"
              }`}
          />
        ))}
      </div>

      </div>
    </section>
  );
}