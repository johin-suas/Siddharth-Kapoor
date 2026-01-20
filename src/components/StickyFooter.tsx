import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

interface Sticky {
  onCTAClick: () => void;
}

const DURATION_MS = 15 * 60 * 1000; // 15 minutes
const STORAGE_KEY = "stickyTimerEndAt";

function getOrCreateDeadline(): number {
  const saved = localStorage.getItem(STORAGE_KEY);
  const now = Date.now();

  if (saved) {
    const endAt = parseInt(saved, 10);
    if (Number.isFinite(endAt) && endAt > now) return endAt;
  }
  const endAt = now + DURATION_MS;
  localStorage.setItem(STORAGE_KEY, String(endAt));
  return endAt;
}

function formatTime(msLeft: number): string {
  const total = Math.max(0, Math.floor(msLeft / 1000));
  const mm = String(Math.floor(total / 60)).padStart(2, "0");
  const ss = String(total % 60).padStart(2, "0");
  return `${mm}:${ss}`;
}

const StickyFooter = ({ onCTAClick }: Sticky) => {
  const [endAt, setEndAt] = useState<number>(() => getOrCreateDeadline());
  const [now, setNow] = useState<number>(Date.now());
  const tickRef = useRef<number | null>(null);

  useEffect(() => {
    tickRef.current = window.setInterval(() => setNow(Date.now()), 250) as unknown as number;
    return () => {
      if (tickRef.current) clearInterval(tickRef.current);
    };
  }, []);

  const msLeft = useMemo(() => endAt - now, [endAt, now]);

  useEffect(() => {
    if (msLeft <= 0) {
      const newEnd = Date.now() + DURATION_MS;
      localStorage.setItem(STORAGE_KEY, String(newEnd));
      setEndAt(newEnd);
    }
  }, [msLeft]);

  const goToRegister = () => {
    const el = document.getElementById("register");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    else onCTAClick?.();
  };

  return (
    <motion.div
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      className="fixed bottom-0 left-0 right-0 z-50 md:hidden"
      style={{ backgroundColor: "#A43920" }}
    >
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between gap-4">
          {/* Timer + Price */}
          <div className="leading-tight text-white">
            {/* BIG Timer */}
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold opacity-90">
                Offer ends in
              </span>
              <span className="inline-flex items-center rounded-lg bg-white/15 px-3 py-1 font-mono text-[20px] font-extrabold">
                {formatTime(msLeft)}
              </span>
            </div>

            {/* Price below */}
            <p className="mt-1 font-montserrat font-extrabold text-[20px]">
              ₹99{" "}
              <span className="ml-2 align-middle text-[14px] opacity-80 line-through font-semibold">
                ₹499
              </span>
            </p>
          </div>

          {/* CTA */}
          <Button
            onClick={goToRegister}
            size="lg"
            className="
              bg-white text-[#A43920]
              font-montserrat font-extrabold
              rounded-full shadow-lg
              px-6 py-5 whitespace-nowrap
              hover:bg-white/90
            "
          >
           Register For Just ₹99
          </Button>
        </div>
      </div>
    </motion.div>
  );
};

export default StickyFooter;
