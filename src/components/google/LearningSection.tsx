import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";

const bullets = [
  "How Professionals Use Structured, Rule-Based Methods With Charts And Data",
  "Ways To Reduce Emotional Decisions By Applying Systematic Frameworks",
  "How To Explore Automation Setups That Save Time Without Coding",
  "Study And Practice 3 Popular Backtested Patterns & Systems",
  "Step-By-Step Demo On Setting Up Your Own Simplified Workflow",
];

const SEBI_ID = "INH000022297";

const LearningSection = () => {
  return (
    <section className="py-10 md:py-16 bg-white text-black">
      <div className="container mx-auto px-4">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-8 md:mb-12"
        >
          <h2 className="font-montserrat font-bold leading-tight text-[22px] xs:text-2xl sm:text-3xl md:text-4xl lg:text-5xl">
            What You’ll <span className="text-[#1895AD]">Learn Inside</span>
          </h2>
          <div className="mx-auto mt-3 h-[3px] w-28 rounded-full bg-[#C9A24E]" />
        </motion.div>

        {/* Cards (dashed, gold) */}
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6">
          {bullets.slice(0, 2).map((text, i) => (
            <motion.div
              key={text}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: i * 0.06 }}
              className="rounded-2xl bg-white p-5 md:p-6 border-2 border-dashed"
              style={{ borderColor: "#C9A24E" }}
            >
              <div className="flex items-start gap-3">
                <span className="mt-0.5 inline-flex h-6 w-6 items-center justify-center rounded-[6px] bg-[#1895AD]">
                  <Check className="h-4 w-4" />
                </span>
                <p className="font-medium leading-relaxed text-[15px] sm:text-base">
                  {text}
                </p>
              </div>
            </motion.div>
          ))}

          {bullets.slice(2, 4).map((text, i) => (
            <motion.div
              key={text}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: (i + 2) * 0.06 }}
              className="rounded-2xl bg-white p-5 md:p-6 border-2 border-dashed"
              style={{ borderColor: "#C9A24E" }}
            >
              <div className="flex items-start gap-3">
                <span className="mt-0.5 inline-flex h-6 w-6 items-center justify-center rounded-[6px] bg-[#1895AD]">
                  <Check className="h-4 w-4" />
                </span>
                <p className="font-medium leading-relaxed text-[15px] sm:text-base">
                  {text}
                </p>
              </div>
            </motion.div>
          ))}

          {/* Center wide card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.3 }}
            className="md:col-span-2 rounded-2xl bg-white p-5 md:p-6 border-2 border-dashed"
            style={{ borderColor: "#C9A24E" }}
          >
            <div className="flex items-start gap-3 justify-center">
              <span className="mt-0.5 inline-flex h-6 w-6 items-center justify-center rounded-[6px] bg-[#1895AD]">
                <Check className="h-4 w-4" />
              </span>
              <p className="font-medium leading-relaxed text-center text-[15px] sm:text-base max-w-3xl">
                {bullets[4]}
              </p>
            </div>
          </motion.div>
        </div>

        {/* One-liner note */}
        <p className="max-w-4xl mx-auto text-center mt-10 md:mt-12 text-[15px] sm:text-base text-[#1a1a1a]">
          This Is An Educational Workshop Focused On Helping You Understand How Systems And Automation
          Can Be Applied Without Needing Coding Or Complex Setups.
        </p>

        {/* CTA gradient */}
        <div className="mt-6 md:mt-8 flex justify-center">
          <Button
           onClick={() => {
  window.open("https://rzp.io/rzp/0BhJW7T", "_self");
}}
            className="rounded-full px-6 sm:px-8 py-6 text-base sm:text-lg font-extrabold text-white border border-[#C9A24E]
                       bg-[#1895AD] hover:bg-[#1895AD]/90 hover:opacity-95"
          >
            Reserve Your Spot for ₹99
            <span className="ml-1 line-through font-semibold text-gray-700">₹499</span>
          </Button>
        </div>

        {/* Hurry text */}
        <p className="mt-3 text-center text-[13px] sm:text-sm">
          <span className="text-[#C02020] font-semibold">Hurry Up!!!</span>{" "}
          Limited seats Available
        </p>

        {/* SEBI badge */}
        <div className="mt-6 flex justify-center">
          <div className="rounded-2xl px-6 py-5 text-white"
               style={{ backgroundColor: "#4761F2" }}>
            <p className="font-semibold text-sm sm:text-base">
              SEBI Registered : <span className="font-bold">{SEBI_ID}</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LearningSection;
