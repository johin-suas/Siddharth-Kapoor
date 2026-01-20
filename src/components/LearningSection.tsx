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

// ✅ Format today’s date nicely
function getTodayDate() {
  return new Date().toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

const LearningSection = () => {
  const scrollToForm = () => {
    const el = document.getElementById("register");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section className="relative py-12 md:py-16 bg-white text-black">
      {/* Professional separator */}
      <div className="absolute top-0 left-0 right-0">
        <div className="mx-auto h-px w-full bg-gray-200" />
        <div className="mx-auto -mt-[2px] h-[4px] w-20 rounded-full bg-[#3E646E]" />
      </div>

      <div className="container mx-auto px-4">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-8 md:mb-10"
        >
          <h2 className="font-montserrat font-extrabold leading-tight text-[24px] sm:text-3xl md:text-4xl lg:text-5xl">
            What You’ll <span className="text-[#A43920]">Learn Inside</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-gray-700 font-medium max-w-3xl mx-auto">
            Clear, practical systems you can apply immediately — without complex setups.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6">
          {bullets.slice(0, 4).map((text, idx) => (
            <motion.div
              key={text}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.05 }}
              className="rounded-2xl bg-white p-5 md:p-6 border border-gray-200 shadow-sm"
            >
              <div className="flex items-start gap-3">
                <span className="mt-0.5 inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[#A43920]">
                  <Check className="h-4 w-4 text-white" />
                </span>
                <p className="font-medium leading-relaxed text-[15px] sm:text-base text-gray-900">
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
            transition={{ duration: 0.45, delay: 0.25 }}
            className="md:col-span-2 rounded-2xl bg-white p-5 md:p-6 border border-gray-200 shadow-sm"
          >
            <div className="flex items-start gap-3 justify-center">
              <span className="mt-0.5 inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[#A43920]">
                <Check className="h-4 w-4 text-white" />
              </span>
              <p className="font-medium leading-relaxed text-center text-[15px] sm:text-base text-gray-900 max-w-3xl">
                {bullets[4]}
              </p>
            </div>
          </motion.div>
        </div>

        {/* Note */}
        <p className="max-w-4xl mx-auto text-center mt-10 text-[15px] sm:text-base text-gray-700">
          This is an educational workshop focused on understanding how systems and automation can be applied
          without needing coding or complex setups.
        </p>

        {/* CTA */}
        <div className="mt-6 md:mt-8 flex justify-center">
          <Button
            onClick={scrollToForm}
            className="rounded-full px-7 sm:px-9 py-6 text-base sm:text-lg font-extrabold text-white
                       bg-[#3E646E] hover:bg-[#355860]"
          >
            Register to Reserve ₹99
            <span className="ml-2 line-through font-semibold text-gray-300">₹499</span>
          </Button>
        </div>

        {/* ✅ Updated urgency text with today’s date */}
      {/* Urgency text with popping date */}
<p className="mt-3 text-center text-[13px] sm:text-sm text-gray-700">
  <span className="font-semibold text-[#A43920]">Hurry up —</span>{" "}
  the offer ends on {" "}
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


        {/* SEBI badge */}
        <div className="mt-6 flex justify-center">
          <div className="rounded-2xl px-6 py-5 text-white bg-[#3E646E]">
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
