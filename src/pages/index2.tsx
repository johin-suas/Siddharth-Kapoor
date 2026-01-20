import Hero from "@/components/google/Hero";
import WorkshopDetails from "@/components/google/WorkshopDetails";
import LearningSection from "@/components/google/LearningSection";
import TargetAudience from "@/components/google/TargetAudience";
import Outcomes from "@/components/google/Outcomes";
import Instructor from "@/components/google/Instructor";
import Bonus from "@/components/google/Bonus";
import FAQ from "@/components/google/FAQ";
import StickyFooter from "@/components/google/StickyFooter";
import Footer from "@/components/google/Footer";
import { useState, useEffect } from "react";
import { RegisterPopup } from "@/components/google/RegisterPopup";
import { useFacebookPixel } from "@/hooks/useFacebookPixelHome";

const Index2 = () => {

    const [isFormOpen, setIsFormOpen] = useState(false);


  const handleCTAClick = () => {
    setIsFormOpen(true);
  };

  const handleCloseForm = () => {
    setIsFormOpen(false);
  };

  useFacebookPixel();

  return (
    <div className="min-h-screen">
      <Hero />
      <WorkshopDetails onCTAClick={handleCTAClick} />
      <LearningSection  />
      <TargetAudience onCTAClick={handleCTAClick} />
      <Outcomes onCTAClick={handleCTAClick} />
      <Instructor onCTAClick={handleCTAClick} />
      <FAQ  onCTAClick={handleCTAClick}/>
      <Footer  />
      <StickyFooter onCTAClick={handleCTAClick} />
      <RegisterPopup isOpen={isFormOpen} onClose={handleCloseForm} />
    </div>
  );
};

export default Index2;
