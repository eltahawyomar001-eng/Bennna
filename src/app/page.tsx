"use client";

import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { ProblemInsightSolution } from "@/components/ProblemInsightSolution";
import { StoryToggle } from "@/components/StoryToggle";
import { SocialProof } from "@/components/SocialProof";
import { HowItWorks } from "@/components/HowItWorks";
import { DemoScreens } from "@/components/DemoScreens";
import { Pricing } from "@/components/Pricing";
import { FAQ } from "@/components/FAQ";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <ProblemInsightSolution />
        <StoryToggle />
        <SocialProof />
        <HowItWorks />
        <DemoScreens />
        <Pricing />
        <FAQ />
      </main>
      <Footer />
    </>
  );
}
