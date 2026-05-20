import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Sidebar } from "@/components/Sidebar";
import { IntroSection } from "@/features/intro";
import { WhatIsItSection } from "@/features/what-is-it";
import { CapabilitiesSection } from "@/features/capabilities";
import { WaysToUseSection } from "@/features/ways-to-use";
import { InstallationSection } from "@/features/installation";
import { FirstStepsSection } from "@/features/first-steps";
import { PowerUpsSection } from "@/features/power-ups";
import { WorkflowSection } from "@/features/workflow";
import { TokenSavingSection } from "@/features/token-saving";
import { LearnNextSection } from "@/features/learn-next";

export default function Home() {
  return (
    <>
      <Header />
      <main className="mx-auto flex w-full max-w-6xl gap-12 px-4 py-8 sm:px-6 lg:px-8">
        <Sidebar />
        <article className="min-w-0 flex-1">
          <IntroSection />
          <WhatIsItSection />
          <CapabilitiesSection />
          <WaysToUseSection />
          <InstallationSection />
          <FirstStepsSection />
          <PowerUpsSection />
          <WorkflowSection />
          <TokenSavingSection />
          <LearnNextSection />
          <Footer />
        </article>
      </main>
    </>
  );
}
