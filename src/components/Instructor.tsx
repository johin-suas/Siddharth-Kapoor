import { motion } from "framer-motion";
import {
  Award,
  Gift,
  ChevronRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import coachpng from "@/assets/coachpng.png";
import bonusImage from "@/assets/bonus.webp";

interface InstructorProps {
  onCTAClick: () => void;
}

const Instructor = ({ onCTAClick }: InstructorProps) => {
  const coachParagraph =
    "Trusted coach with 10 Cr+ market exposure and 5+ years of experience decoding financial data, patterns, and systems. Known for simplifying charts into practical, rule-based methods and training 2,300+ learners with clear, no-code workflows built for busy professionals.";

  const goToRegister = () => {
    const el = document.getElementById("register");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    else onCTAClick?.();
  };
    // ✅ Format today’s date nicely
function getTodayDate() {
  return new Date().toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

  return (
    <section className="py-10 md:py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-6xl rounded-3xl border border-gray-200 bg-[#FFF7E6] p-5 sm:p-6 md:p-8 lg:p-10">

          {/* Heading */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="mb-8 text-center"
          >
            <h2 className="font-montserrat text-[22px] font-extrabold text-[#111] sm:text-3xl md:text-4xl lg:text-5xl">
              Meet Your Trainer –{" "}
              <span className="text-[#A43920]">Siddharth Kapoor</span>
            </h2>
          </motion.div>

          {/* Content Grid */}
          <div className="grid gap-8 md:gap-10 lg:grid-cols-2 items-center">

            {/* Coach image (centered) */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45 }}
              className="flex flex-col items-center text-center"
            >
              <div className="w-full max-w-md rounded-2xl border border-gray-200 bg-[#FFF7E6] overflow-hidden">
                <img
                  src={coachpng}
                  alt="Siddharth Kapoor - Coach"
                  className="w-full h-auto object-cover"
                />

                {/* ✅ White background only behind name */}
                <div className="border-t border-gray-200 bg-white px-4 py-3">
                  <h3 className="font-montserrat font-extrabold text-[#111] text-base sm:text-lg">
                    Siddharth Kapoor
                  </h3>
                  <p className="text-sm text-gray-700 font-medium">
                    SEBI Registered Analyst • INH000022297
                  </p>
                </div>
              </div>

              {/* ✅ Paragraph instead of points */}
              <p className="mt-4 max-w-md text-[15px] md:text-base text-[#333] leading-relaxed">
                {coachParagraph}
              </p>
            </motion.div>

            {/* Right column */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45 }}
              className="rounded-2xl border border-gray-200 bg-white p-5 sm:p-6 md:p-8"
            >
              {/* SEBI Badge */}
              <div className="mb-6 flex items-center gap-4 rounded-xl bg-[#3E646E] p-4 text-white">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10">
                  <Award className="h-6 w-6 text-white" />
                </div>
                <div>
                  <p className="font-montserrat font-extrabold">
                    SEBI Registered Analyst
                  </p>
                  <p className="text-sm opacity-90">INH000022297</p>
                </div>
              </div>

              {/* CTA */}
              <Button
                onClick={goToRegister}
                size="lg"
                className="w-full rounded-full bg-[#3E646E] py-4 font-montserrat font-extrabold text-white hover:bg-[#355860]"
              >
                Register to Reserve ₹99
                <span className="ml-2 opacity-80 line-through text-gray-300">₹499</span>
              </Button>
            </motion.div>
          </div>

          {/* Bonus Section */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="mt-10 md:mt-14"
          >
            <div className="flex justify-center">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#A43920] px-5 py-2 text-white font-extrabold shadow-md">
                <Gift className="h-5 w-5" />
                Exclusive Bonuses
              </div>
            </div>

            <p className="mt-3 text-center font-semibold text-[#A43920]">
              Worth ₹2800 — Free With Registration
            </p>

            <div className="mt-6 rounded-2xl border-2 border-[#A43920] bg-white shadow-sm overflow-hidden">
              <div className="grid md:grid-cols-2 gap-6 p-4 sm:p-6 md:p-8">
                <img
                  src={bonusImage}
                  alt="Exclusive Bonus"
                  className="w-full rounded-xl object-cover border border-gray-200"
                />

                <div>
                  <h4 className="font-montserrat text-xl font-extrabold text-[#111]">
                    Bonus: Practice Prompts for Sector Analysis
                  </h4>

                  <ul className="mt-4 space-y-3">
                    <li className="flex gap-2">
                      <ChevronRight className="mt-1 h-4 w-4 text-[#A43920]" />
                      <p className="text-[#333]">
                        AI-powered prompts to explore sector analysis using data and reports.
                      </p>
                    </li>
                    <li className="flex gap-2">
                      <ChevronRight className="mt-1 h-4 w-4 text-[#A43920]" />
                      <p className="text-[#333]">
                        Educational use only — experiment and build confidence responsibly.
                      </p>
                    </li>
                  </ul>

                  <p className="mt-4 font-extrabold text-[#A43920]">
                    Worth ₹2800
                  </p>

                  <Button
                    onClick={goToRegister}
                    className="mt-5 w-full rounded-full bg-[#3E646E] text-white font-extrabold py-4 hover:bg-[#355860]"
                  >
                    Get Bonuses — Register Now
                  </Button>
                  <p className="mt-3 text-center text-[13px] sm:text-sm text-gray-700">
  <span className="font-semibold text-[#A43920]">Hurry up —</span>{" "}
  Bonus offer valid  only till{" "}
  <motion.span
    className="inline-block font-extrabold text-[#A43920] ml-1"
    animate={{
      scale: [1, 1.12, 1],
      boxShadow: [
        "0 0 0px rgba(164,57,32,0)",
        "0 0 12px rgba(164,57,32,0.45)",
        "0 0 0px rgba(164,57,32,0)",
      ],
    }}
    transition={{
      duration: 1.6,
      repeat: Infinity,
      repeatDelay: 1.5,
      ease: "easeInOut",
    }}
  >
    ({getTodayDate()})
  </motion.span>
</p>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Instructor;
