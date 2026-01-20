import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";

interface InstructorProps {
  onCTAClick: () => void;
}

const Outcomes = ({ onCTAClick }: InstructorProps) => {
  const outcomes = [
    "Read charts and patterns with more confidence",
    "Practice structured workflows instead of guesswork",
    "Explore no-code automation for time-saving systems",
    "Apply frameworks that reduce stress and emotional choices",
    "Build clarity and confidence to practice responsibly with data",
  ];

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
    <section className="py-12 md:py-16 bg-white">
      <div className="container mx-auto px-4">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-6 md:mb-10"
        >
          <h2 className="font-montserrat font-extrabold leading-tight text-[#111] text-[22px] sm:text-3xl md:text-4xl lg:text-5xl mb-2">
            After Attending This Workshop,{" "}
            <span className="text-[#A43920]">You'll Be Able To</span>
          </h2>
          <p className="mt-2 text-sm sm:text-base text-gray-700 font-medium max-w-3xl mx-auto">
            Practical outcomes you can apply immediately—without complex setups.
          </p>
        </motion.div>

        {/* Outcomes List */}
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5 md:gap-6 mb-8 md:mb-12">
            {outcomes.map((outcome, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.06, ease: "easeOut" }}
                className="flex items-start gap-3 sm:gap-4 p-4 sm:p-5 md:p-6 rounded-2xl border border-gray-200 bg-white shadow-sm hover:shadow-md transition-all"
              >
                <CheckCircle2 className="text-[#A43920] w-5 h-5 sm:w-6 sm:h-6 mt-0.5 flex-shrink-0" />
                <p className="text-[15px] md:text-base text-gray-700 leading-relaxed">
                  {outcome}
                </p>
              </motion.div>
            ))}
          </div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="text-center"
          >
            <Button
              onClick={() => {
                window.fbq?.("track", "Lead", {
                  content_name: "AI Trading Workshop - Outcomes CTA",
                });
                goToRegister();
              }}
              size="lg"
              className="bg-[#3E646E] hover:bg-[#355860] text-white font-montserrat font-extrabold
                         text-sm sm:text-base md:text-lg px-7 sm:px-10 md:px-12 py-4 sm:py-5 md:py-6
                         rounded-full shadow-md hover:shadow-lg transition-all"
            >
              Register to Reserve ₹99
              <span className="ml-2 line-through font-semibold text-gray-300">₹499</span>
            </Button>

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
            <p className="mt-3 text-[13px] sm:text-sm text-gray-700">
              <span className="text-[#A43920] font-semibold">Limited seats</span> • Reserve your spot now
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Outcomes;
