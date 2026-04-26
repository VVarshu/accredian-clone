"use client";

import Image from "next/image";
import Link from "next/link";

export default function Footer({ onEnquireClick }) {
  return (
    <footer className="bg-blue-50 pt-16 pb-8 px-4 border-t border-gray-200">
      <div className="max-w-7xl mx-auto">

        {/* TOP SECTION */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 mb-10">

          {/* LOGO */}
          <div>
            <div className="mb-3">
              <Image
                src="https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/other/logo.webp"
                alt="Accredian Logo"
                width={140}
                height={40}
                className="object-contain"
              />
            </div>

            <p className="text-gray-500 text-sm">
              Credentials that matter
            </p>
          </div>

          {/* CTA */}
          <div className="flex flex-col items-start md:items-end">
            <button
              onClick={onEnquireClick}
              className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
            >
              Enquire Now
            </button>
            <p className="text-gray-500 text-sm mt-2">
              Speak with our advisor
            </p>
          </div>
        </div>

        <hr className="border-gray-200 mb-10" />

        {/* LINKS */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-12">

          {/* COMPANY */}
          <div>
            <h4 className="font-semibold text-gray-900 text-lg mb-4">
              Accredian
            </h4>
            <ul className="space-y-3 text-gray-600 text-sm">
              <li>
                <Link href="#" className="hover:text-blue-600">
                  About
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-blue-600">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-blue-600">
                  Why Accredian
                </Link>
              </li>
            </ul>
          </div>

          {/* CONTACT */}
          <div>
            <h4 className="font-semibold text-gray-900 text-lg mb-4">
              Contact Us
            </h4>

            <div className="space-y-3 text-gray-600 text-sm">
              <p>
                Email:{" "}
                <a
                  href="mailto:enterprise@accredian.com"
                  className="text-blue-600 hover:underline"
                >
                  enterprise@accredian.com
                </a>
              </p>

              <p className="leading-relaxed max-w-sm">
                4th Floor, 250, Phase IV, Udyog Vihar, Sector 18,
                Gurugram, Haryana
              </p>
            </div>
          </div>
        </div>

        <hr className="border-gray-200 mb-6" />

        {/* COPYRIGHT */}
        <p className="text-center text-gray-500 text-xs">
          © 2026 Accredian — All Rights Reserved
        </p>
      </div>
    </footer>
  );
}