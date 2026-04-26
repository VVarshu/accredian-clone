"use client";
import { useState } from "react";
import Navbar from "@/components/Navbar";
import Main from "@/components/Main";
import Stats from "@/components/Stats";
import Clients from "@/components/Clients";
import Edge from "@/components/Edge";
import Domain from "@/components/Domain";
import Courses from "@/components/Courses";
import Skill from "@/components/Skill";
import Cat from "@/components/Cat";
import HowItWorks from "@/components/HowItWorks";
import Faqs from "@/components/Faqs";
import Test from "@/components/Test";
import ContactUs from "@/components/ContactUs";
import Footer from "@/components/Footer";



export default function Home() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <main>
      <Navbar />
      <Main />
      <Stats />
      <Clients />
      <Edge />
      <Domain />
      <Courses />
      <Skill />
      <Cat />
      <HowItWorks />
      <Faqs />
      <Test />
      <ContactUs isOpen={isOpen} setIsOpen={setIsOpen} />
      <Footer onEnquireClick={() => setIsOpen(true)} />
    </main>
   

    
  );
}