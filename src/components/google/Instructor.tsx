import { motion } from "framer-motion";
import { CheckCircle2, Award, Trophy, BarChart2, Users, Gift, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import coachpng from "@/assets/coachpng.png";
import bonusImage from "@/assets/bonus.webp";

interface InstructorProps {
  onCTAClick: () => void;
}

const Instructor = ({ onCTAClick }: InstructorProps) => {
  const credentials = [
    "5+ years working with financial data, patterns, and systems",
    "Experience simplifying charts into practical, rule-based methods",
    "Trained 2,300+ learners in structured money education",
    "Known for teaching simple, no-code workflows and automation for busy professionals",
  ];

  return (
    <section className="py-10 md:py-16 bg-background">
      <div className="container mx-auto px-4">
        {/* Elevated Wrapper */}
        <div className="relative mx-auto max-w-6xl overflow-visible rounded-3xl border border-gray-200 bg-white p-5 shadow-xl sm:p-6 md:p-8 lg:p-10 md:shadow-2xl">
          {/* ambient accents */}
          <div className="pointer-events-none absolute inset-0 -z-10 rounded-3xl bg-[radial-gradient(80%_60%_at_15%_10%,#1895AD14_0%,transparent_45%),radial-gradient(70%_50%_at_90%_20%,#A4392012_0%,transparent_40%)]" />

          {/* Heading */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45 }}
            className="mb-8 text-center md:mb-10"
          >
            <h2 className="font-montserrat text-[22px] font-bold leading-tight text-[#111] sm:text-3xl md:text-4xl lg:text-5xl">
              Meet Your Trainer -<span style={{ color: "#A43920" }}> Siddharth Kapoor</span>
            </h2>
            <div className="mx-auto mt-4 h-px w-24 bg-gradient-to-r from-transparent via-[#A43920] to-transparent" />
          </motion.div>

          {/* Content Grid */}
          <div className="grid items-center gap-8 md:gap-12 lg:grid-cols-2">
            {/* Coach PNG */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45 }}
              className="flex flex-col items-center"
            >
              <div className="relative w-[260px] sm:w-[300px] md:w-[340px] lg:w-[380px]">
                <div className="absolute inset-0 -z-10 flex items-start justify-center pt-[10%]">
                  <div className="w-[90%] aspect-square rounded-full bg-[radial-gradient(circle,rgba(24,149,173,0.25)_0%,rgba(62,100,110,0.15)_40%,transparent_70%)] blur-xl shadow-[0_0_60px_rgba(24,149,173,0.3)]" />
                </div>
                <img
                  src={coachpng}
                  alt="Siddharth Kapoor - Coach"
                  className="relative h-auto w-full drop-shadow-[0_12px_28px_rgba(0,0,0,0.25)] z-10"
                />
                <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 z-20">
                  <div className="rounded-full bg-[#3E646E] px-6 py-2.5 text-center text-white shadow-lg shadow-[#3E646E]/40 min-w-[70%]">
                    <h3 className="font-montserrat text-base font-bold sm:text-base whitespace-nowrap">
                      Siddharth Kapoor
                    </h3>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right column */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45 }}
              className="rounded-2xl border border-gray-200 bg-white p-5 shadow-lg sm:p-6 md:p-8"
            >
              {/* Highlights */}
              <div className="mb-5 flex flex-wrap gap-2 md:mb-6">
                <span className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-gray-50 px-3 py-1 text-xs font-medium text-[#3E646E] sm:text-base">
                  <Trophy className="h-4 w-4 text-[#A43920]" />
                  Trusted Coach
                </span>
                <span className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-gray-50 px-3 py-1 text-xs font-medium text-[#3E646E] sm:text-base">
                  <BarChart2 className="h-4 w-4 text-[#1895AD]" />
                  10 Cr+ Exposure
                </span>
                <span className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-gray-50 px-3 py-1 text-xs font-medium text-[#3E646E] sm:text-base">
                  <Users className="h-4 w-4 text-[#58F96F]" />
                  2300+ Learners
                </span>
              </div>

              {/* Credentials */}
              <div className="mb-6 space-y-3 sm:mb-8 sm:space-y-4">
                {credentials.map((c, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-[#1895AD]" />
                    <p className="text-[#333] text-base leading-relaxed sm:text-[15px] md:text-base">
                      {c}
                    </p>
                  </div>
                ))}
              </div>

              {/* SEBI Badge */}
              <div className="mb-6 flex items-center gap-4 rounded-xl bg-[#3E646E]/95 p-4 text-white sm:mb-8 sm:p-5 md:p-6">
                <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-white/10 sm:h-14 sm:w-14">
                  <Award className="h-7 w-7 text-[#58F96F] sm:h-8 sm:w-8" />
                </div>
                <div>
                  <p className="font-montserrat text-base font-bold sm:text-base md:text-lg">
                    SEBI Registered Analyst
                  </p>
                  <p className="text-xs opacity-90 sm:text-base">INH000022297</p>
                </div>
              </div>

              {/* CTA */}
              <Button
                onClick={() => {
                  window.open("https://rzp.io/rzp/0BhJW7T", "_self");
                }}
                size="lg"
                className="w-full rounded-full bg-[#1895AD] py-4 font-montserrat text-base font-bold text-white shadow-lg transition-all hover:bg-[#14829A] hover:shadow-xl sm:py-5 md:py-6 sm:text-base md:text-lg"
              >
                Register For Just ₹99
                <span className="ml-2 opacity-80 line-through">₹499</span>
              </Button>
            </motion.div>
          </div>

          {/* ===== Bonus Section After Coach ===== */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45 }}
            className="mt-12 md:mt-16"
          >
            <h3 className="text-center font-montserrat font-extrabold text-[#111] text-2xl sm:text-3xl">
              Exclusive Bonuses <span className="opacity-80">(Worth ₹2800 – Free With Registration)</span>
            </h3>

            <div className="mt-6 rounded-3xl border border-gray-200 bg-white shadow-md overflow-hidden">
              <div className="grid md:grid-cols-2 items-center gap-6 p-4 sm:p-6 md:p-8">
                {/* Image */}
                <div className="w-full">
                  <img
                    src={bonusImage}
                    alt="Exclusive Bonus"
                    className="w-full h-auto rounded-2xl object-cover border border-gray-200"
                  />
                </div>

                {/* Text */}
                <div>
                  <div className="inline-flex items-center gap-2 rounded-full border border-[#3E646E]/30 bg-[#3E646E]/10 px-3 py-1">
                    <Gift className="h-4 w-4 text-[#3E646E]" />
                    <span className="text-sm font-semibold text-[#3E646E]">Bonus</span>
                  </div>

                  <h4 className="mt-3 font-montserrat text-xl sm:text-2xl font-extrabold text-[#111]">
                    Bonus: Practice Prompts for Sector Analysis
                  </h4>

                  <ul className="mt-4 space-y-3">
                    <li className="flex items-start gap-2">
                      <ChevronRight className="mt-1 h-4 w-4 text-[#1895AD]" />
                      <p className="text-[#333]">
                        Get a set of AI-powered practice prompts designed to help you explore how different
                        sectors can be analyzed through data and reports.
                      </p>
                    </li>
                    <li className="flex items-start gap-2">
                      <ChevronRight className="mt-1 h-4 w-4 text-[#1895AD]" />
                      <p className="text-[#333]">
                        These are for educational use only—try them out, experiment, and build confidence in
                        using smart tools for research.
                      </p>
                    </li>
                  </ul>

                  <p className="mt-4 font-montserrat font-extrabold text-[#A43920]">Worth Rs. 2800</p>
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
