import { useState, Suspense, lazy } from "react";
import Hero from "@/components/Hero";
import Footer from "@/components/Footer";
import StickyFooter from "@/components/StickyFooter";
import { RegisterPopup } from "@/components/RegisterPopup";
import { useFacebookPixel } from "@/hooks/useFacebookPixelHome";

// ✅ Lazy-load below-the-fold sections
const LearningSection = lazy(() => import("@/components/LearningSection"));
const TargetAudience = lazy(() => import("@/components/TargetAudience"));
const Outcomes = lazy(() => import("@/components/Outcomes"));
const Instructor = lazy(() => import("@/components/Instructor"));
const FAQ = lazy(() => import("@/components/FAQ"));

/**
 * ✅ Load children only when close to viewport
 * rootMargin loads it BEFORE user reaches it (smooth)
 */
function LazyRender({
  children,
  rootMargin = "600px 0px",
  fallbackHeight = 400,
}: {
  children: React.ReactNode;
  rootMargin?: string;
  fallbackHeight?: number;
}) {
  const [show, setShow] = useState(false);

  // simple IntersectionObserver (no extra deps)
  const ref = (node: HTMLDivElement | null) => {
    if (!node || show) return;

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShow(true);
          obs.disconnect();
        }
      },
      { rootMargin }
    );

    obs.observe(node);
  };

  return (
    <div ref={ref}>
      {show ? (
        children
      ) : (
        // lightweight placeholder to prevent layout shift
        <div style={{ height: fallbackHeight }} />
      )}
    </div>
  );
}

const Index = () => {
  const [isFormOpen, setIsFormOpen] = useState(false);

  const handleCTAClick = () => setIsFormOpen(true);
  const handleCloseForm = () => setIsFormOpen(false);

  useFacebookPixel();

  return (
    <div className="min-h-screen">
      {/* ✅ Keep Hero eager (LCP) */}
      <Hero />

      {/* ✅ Everything below is lazy + loaded near viewport */}
      <Suspense fallback={<div style={{ height: 300 }} />}>
        <LazyRender fallbackHeight={520}>
          <LearningSection />
        </LazyRender>

        <LazyRender fallbackHeight={520}>
          <TargetAudience onCTAClick={handleCTAClick} />
        </LazyRender>

        <LazyRender fallbackHeight={520}>
          <Outcomes onCTAClick={handleCTAClick} />
        </LazyRender>

        <LazyRender fallbackHeight={520}>
          <Instructor onCTAClick={handleCTAClick} />
        </LazyRender>

        <LazyRender fallbackHeight={520}>
          <FAQ onCTAClick={handleCTAClick} />
        </LazyRender>
      </Suspense>

      {/* ✅ Footer + StickyFooter stay normal */}
      <Footer />
      <StickyFooter onCTAClick={handleCTAClick} />

      {/* Popup stays normal */}
      <RegisterPopup isOpen={isFormOpen} onClose={handleCloseForm} />
    </div>
  );
};

export default Index;
