"use client";

import { useState } from "react";
import Image from "next/image";
import { X, Headset, ChevronRight } from "lucide-react";

export default function ContactUs() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section id="enquire" className="bg-gray-100 py-8 px-4">
      <div className="max-w-7xl mx-auto">

        {/* CTA Banner */}
        <div className="bg-blue-600 rounded-2xl p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">

          {/* Background Glow */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500 rounded-full blur-3xl opacity-20 -mr-20 -mt-20"></div>

          {/* Left Content */}
          <div className="flex items-center gap-5 z-10 text-white">
            <div className="bg-white p-3 rounded-xl">
              <Headset className="w-8 h-8 text-blue-600" />
            </div>

            <div>
              <h3 className="text-xl md:text-2xl font-bold">
                Want to Learn More About Our Training Solutions?
              </h3>
              <p className="text-blue-100 text-sm mt-1">
                Get expert guidance for your team’s success!
              </p>
            </div>
          </div>

          {/* Button */}
          <button
            onClick={() => setIsOpen(true)}
            className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold flex items-center gap-2 hover:bg-gray-100 transition z-10"
          >
            Contact Us <ChevronRight size={18} />
          </button>
        </div>

        {/* MODAL */}
        {isOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm px-4">

            <div className="bg-white w-full max-w-4xl rounded-2xl overflow-hidden flex flex-col md:flex-row shadow-lg">

              {/* LEFT IMAGE */}
              <div className="hidden md:block md:w-1/2 relative min-h-[450px]">
                <Image
                  src="/edge/contact.webp"
                  alt="Team"
                  fill
                  className="object-cover"
                />
              </div>

              {/* FORM */}
              <div className="w-full md:w-1/2 p-6 md:p-8 relative">

                {/* Close */}
                <button
                  onClick={() => setIsOpen(false)}
                  className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
                >
                  <X size={20} />
                </button>

                <h2 className="text-xl font-bold text-gray-900 mb-6">
                  Enquire Now
                </h2>

                <form className="space-y-4">

                  <input
                    type="text"
                    placeholder="Enter Name"
                    className="w-full border-b border-gray-300 py-2 outline-none focus:border-blue-600 text-gray-500"
                  />

                  <input
                    type="email"
                    placeholder="Enter Email"
                    className="w-full border-b border-gray-300 py-2 outline-none focus:border-blue-600 text-gray-500"
                  />

                  <div className="flex gap-2 border-b border-gray-300 py-2">
                    <span className="text-gray-500">+91</span>
                    <input
                      type="tel"
                      placeholder="Mobile Number"
                      className="flex-1 outline-none text-gray-500"
                    />
                  </div>

                  <input
                    type="text"
                    placeholder="Company Name"
                    className="w-full border-b border-gray-300 py-2 outline-none focus:border-blue-600 text-gray-500"
                  />

                  <select className="w-full border-b border-gray-300 py-2 text-gray-500 outline-none focus:border-blue-600 bg-transparent ">
                    <option>Select Domain</option>
                    <option>Data Science</option>
                    <option>Product Management</option>
                  </select>

                  <input
                    type="number"
                    placeholder="Number of Candidates"
                    className="w-full border-b border-gray-300 py-2 outline-none focus:border-blue-600 text-gray-500"
                  />

                  <select className="w-full border-b border-gray-300 py-2 text-gray-500 outline-none focus:border-blue-600 bg-transparent ">
                    <option>Mode of Delivery</option>
                    <option>Online</option>
                    <option>Offline</option>
                  </select>

                  <input
                    type="text"
                    placeholder="Location"
                    className="w-full border-b border-gray-300 py-2 outline-none focus:border-blue-600 text-gray-500"
                  />

                  <button className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold mt-4 hover:bg-blue-700 transition">
                    Submit
                  </button>

                </form>
              </div>

            </div>
          </div>
        )}
      </div>
    </section>
  );
}