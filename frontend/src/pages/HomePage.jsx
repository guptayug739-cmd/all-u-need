import React from "react";
import Hero from "../components/home/Hero";
import ServiceCategories from "../components/home/ServiceCategories";
import HowItWorks from "../components/home/HowItWorks";
import Stats from "../components/home/Stats";
import Testimonials from "../components/home/Testimonials";
import DownloadApp from "../components/home/DownloadApp";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ServiceCategories />
      <Stats />
      <HowItWorks />
      <Testimonials />
      <DownloadApp />
    </>
  );
}
