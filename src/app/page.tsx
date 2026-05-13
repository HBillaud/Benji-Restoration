"use client";

import { useState } from "react";
import { AnimationsProvider } from "@/context/animations";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ContactModal from "@/components/layout/ContactModal";
import Hero from "@/components/sections/Hero";
import BenjiHouse from "@/components/sections/BenjiHouse";
import Services from "@/components/sections/Services";
import About from "@/components/sections/About";
import RecentProjects from "@/components/sections/RecentProjects";
import CTA from "@/components/sections/CTA";

export default function HomePage() {
  const [contactOpen, setContactOpen] = useState(false);
  const openContact = () => setContactOpen(true);
  const closeContact = () => setContactOpen(false);

  return (
    <AnimationsProvider storageKey="benji-home">
      <Navbar onContactClick={openContact} />
      <main>
        <Hero onContactClick={openContact} />
        <BenjiHouse />
        <Services />
        <About />
        <RecentProjects />
        <CTA onContactClick={openContact} />
      </main>
      <Footer onContactClick={openContact} />
      <ContactModal open={contactOpen} onClose={closeContact} />
    </AnimationsProvider>
  );
}
