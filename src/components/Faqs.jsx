"use client";

import { useState } from 'react';
import { ChevronDown } from 'lucide-react'; 

const FAQ_DATA = {
  "About the Course": [
    { 
      question: "What types of corporate training programs does Accredian offer?", 
      answer: "Accredian provides industry-specific, customizable training programs tailored to meet your organization's unique needs, covering domains like leadership, tech, data, and fintech." 
    },
    { 
      question: "What domain specializations are available?", 
      answer: "We offer expertise in various domains, including Leadership Development, Tech & Data, Fintech, Digital Business, Product Innovation, Operations Management, and Generative AI." 
    }
  ],
  "About the Delivery": [
    { 
      question: "Can the course be customized for specific industries or teams?", 
      answer: "Absolutely! Our programs are fully customizable, including content, format, timing, and industry-specific focus, to align with your organization’s goals." 
    },
    {
        question: "Who are the instructors for this program?",
        answer: "Our courses are delivered by industry leaders, experienced mentors, and domain experts with real-world insights.",
    },
    {
        question:"What formats are the programs delivered in?",
        answer:"Programs can be delivered in various formats, including online, offline, hybrid, and on-demand, based on your team's preferences and requirements.",
    },
  ],
  "Miscellaneous": [
    { 
      question: "What is the ideal team size for corporate training?", 
      answer: "Our programs are flexible and can cater to teams of any size, from small groups to large organizational cohorts." 
    },
    {
        question:"How do we get started with Accredian?",
        answer:"Get started with Accredian by contacting us or requesting a quote on our website. Our team will guide you through the process—from skill gap analysis to a custom program tailored to your needs.",
    }
  ]
};

export default function Faqs() {
  const [activeCategory, setActiveCategory] = useState("About the Course");
  const [openIndex, setOpenIndex] = useState(null);

  const categories = Object.keys(FAQ_DATA);

  return (
    <section id = "faqs"  className="w-full py-8 bg-gray-100">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <h2 className="text-5xl font-bold text-gray-900 mb-16">
          Frequently Asked <span className="text-blue-600">Questions</span>
        </h2>

        <div className="flex flex-col lg:flex-row gap-16">
          {/* Sidebar - Left */}
          <div className="w-full lg:w-1/3 flex flex-col gap-5">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  setActiveCategory(cat);
                  setOpenIndex(null); // Reset accordion on category change
                }}
                className={`text-left px-8 py-5 rounded-xl text-lg font-semibold transition-all duration-200 ${
                  activeCategory === cat
                    ? "bg-white shadow-[0_10px_30px_rgba(0,0,0,0.1)] text-blue-600 border-l-4 border-blue-600"
                    : "bg-gray-50 text-gray-500 hover:bg-gray-100"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Accordion - Right */}
          <div className="flex-1">
            <div className="space-y-4">
              {FAQ_DATA[activeCategory].map((item, idx) => (
                <div key={idx} className="border-b border-gray-100 last:border-0">
                  <button
                    onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                    className="w-full flex justify-between items-center py-6 text-left group"
                  >
                    <span className={`text-xl font-bold transition-colors ${openIndex === idx ? 'text-blue-600' : 'text-gray-800 group-hover:text-blue-500 font-bold'}`}>
                      {item.question}
                    </span>
                    <ChevronDown 
                      className={`w-6 h-6 text-gray-400 transition-transform duration-300 ${openIndex === idx ? "rotate-180 text-blue-600" : ""}`} 
                    />
                  </button>
                  
                  {/* Transition/Content Area */}
                  <div 
                    className={`overflow-hidden transition-all duration-300 ease-in-out ${
                      openIndex === idx ? "max-h-40 opacity-100 pb-8" : "max-h-0 opacity-0"
                    }`}
                  >
                    <p className="text-gray-600 text-lg leading-relaxed">
                      {item.answer}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA Button */}
            <div className="mt-12">
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-10 py-4 rounded-lg font-bold text-lg shadow-lg shadow-blue-200 transition-all active:scale-95">
                Enquire Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}