import React from "react";
import dynamic from "next/dynamic";

import Hero from "../components/Hero";
import LlmAuditFeature from "../components/LlmAuditFeature";
import PortfolioSlider from "../components/PortfolioSlider";
import ExperienceTimeline from "../components/ExperienceTimeline";
import CertificationsShowcase from "../components/CertificationsShowcase";
import CybersecurityLabs from "../components/CybersecurityLabs";
import Writing from "../components/Writing";
import About from "../components/About";
import { getAllBlogPosts } from "../lib/blog-server";

// Below the fold and interactive: load their JS after the rest.
const FitAssessment = dynamic(() => import("../components/FitAssessment"));
const Contact = dynamic(() => import("../components/Contact"));

export default function Home() {
  return (
    <>
      <Hero />
      {/* Same order as the navbar, left to right. Keep them in step so the
          active link moves steadily right as you scroll. */}
      <LlmAuditFeature />
      <PortfolioSlider />
      <ExperienceTimeline />
      <CertificationsShowcase />
      <CybersecurityLabs />
      <Writing posts={getAllBlogPosts()} />
      <About />
      <FitAssessment />
      <Contact />
    </>
  );
}
