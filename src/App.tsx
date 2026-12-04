import { useState } from "react";
import Header from "./components/Header";
import TabulationSheet from "./components/TabulationSheet";
import ConditionGuide from "./components/ConditionGuide";
import Methodology from "./components/Methodology";
import Results from "./components/Results";
import Explainability from "./components/Explainability";
import Footer from "./components/Footer";
import ResearchArea from "./components/ResearchArea";
import type { ClassId } from "./data/classes";

export default function App() {
  const [sampleClass, setSampleClass] = useState<ClassId | null>(null);
  const [guideClass, setGuideClass] = useState<ClassId>("chickenpox");

  const onResult = (winner: ClassId | null) => {
    setSampleClass(winner);
    if (winner) setGuideClass(winner);
  };

  return (
    <div className="min-h-screen bg-ivory text-ink">
      <Header />
      <main id="main">
        <TabulationSheet onResult={onResult} />
        <ConditionGuide selected={guideClass} onSelect={setGuideClass} sampleClass={sampleClass} />
        <ResearchArea>
          <Methodology />
          <Results />
          <Explainability />
        </ResearchArea>
      </main>
      <Footer />
    </div>
  );
}
