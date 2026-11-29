import { useState } from "react";
import type { CaseStudy } from "../../../data/portfolioData";
import { AboutSection } from "../../organisms/AboutSection/AboutSection";
import { CaseStudyModal } from "../../organisms/CaseStudyModal/CaseStudyModal";
import { DeskPlaygroundSection } from "../../organisms/DeskPlaygroundSection/DeskPlaygroundSection";
import { EditorialCursor } from "../../organisms/EditorialCursor/EditorialCursor";
import { FooterSection } from "../../organisms/FooterSection/FooterSection";
import { HeroCover } from "../../organisms/HeroCover/HeroCover";
import { PreloaderCurtain } from "../../organisms/PreloaderCurtain/PreloaderCurtain";
import { ProcessSection } from "../../organisms/ProcessSection/ProcessSection";
import { WorksSection } from "../../organisms/WorksSection/WorksSection";

export function EditorialPortfolioTemplate() {
  const [selectedCase, setSelectedCase] = useState<CaseStudy | null>(null);
  const [curtainLifted, setCurtainLifted] = useState(false);

  return (
    <main>
      <EditorialCursor />
      <PreloaderCurtain onComplete={() => setCurtainLifted(true)} />
      <HeroCover revealed={curtainLifted} />
      <AboutSection />
      <ProcessSection />
      <WorksSection onSelectCase={setSelectedCase} />
      <DeskPlaygroundSection />
      <FooterSection />
      <CaseStudyModal
        item={selectedCase}
        onClose={() => setSelectedCase(null)}
      />
    </main>
  );
}
