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

  return (
    <section className="py-10 md:py-16 bg-[#ffffff]">
      <div className="container mx-auto px-4">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-6 md:mb-10"
        >
          <h2 className="font-montserrat font-bold leading-tight text-[#111] text-[22px] sm:text-3xl md:text-4xl lg:text-5xl mb-2">
            After Attending This Workshop,{" "}
            <span className="text-[#1895AD]">You'll Be Able To</span>
          </h2>
          <div className="mx-auto mt-3 h-px w-24 bg-gradient-to-r from-transparent via-[#58F96F] to-transparent" />
        </motion.div>

        {/* Outcomes List */}
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5 md:gap-6 mb-8 md:mb-12">
            {outcomes.map((outcome, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.08, ease: "easeOut" }}
                className="group flex items-start gap-3 sm:gap-4 p-4 sm:p-5 md:p-6 rounded-2xl border border-gray-200 bg-white shadow-md hover:shadow-lg transition-all"
              >
                <CheckCircle2 className="text-[#1895AD] w-5 h-5 sm:w-6 sm:h-6 mt-0.5 flex-shrink-0" />
                <p className="text-[15px] sm:text-[15px] md:text-base text-gray-700 leading-relaxed">
                  {outcome}
                </p>
              </motion.div>
            ))}
          </div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center"
          >
            <Button
            onClick={() => {
  window.open("https://rzp.io/rzp/0BhJW7T", "_self");
}}
              size="lg"
              className="bg-[#1895AD] hover:bg-[#90AEC4]/90 text-white font-montserrat font-bold text-sm sm:text-base md:text-lg px-7 sm:px-10 md:px-12 py-4 sm:py-5 md:py-6 rounded-full shadow-lg hover:shadow-xl transition-all"
            >
              Reserve Your Spot for ₹99
            <span className="ml-1 line-through font-semibold text-gray-700">₹499</span>
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Outcomes;
