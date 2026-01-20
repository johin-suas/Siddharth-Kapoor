import { motion } from "framer-motion";
import { Briefcase, GraduationCap, BarChart3 } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Audience {
  onCTAClick: () => void;
}

const TargetAudience = ({ onCTAClick }: Audience) => {
  const audiences = [
    {
      icon: Briefcase,
      title: "Working Professional/ Business Owner",
      description:
        "You’re a working professional or business owner who doesn’t have hours for screens and charts",
    },
    {
      icon: GraduationCap,
      title: "Beginner Trader",
      description:
        "You’re a beginner who feels confused by data and wants a step-by-step roadmap",
    },
    {
      icon: BarChart3,
      title: "Experienced Trader",
      description:
        "You’re experienced but want more structure, discipline, and clarity in your approach",
    },
  ];

  return (
    <section className="py-10 md:py-16 bg-[#ffffff]">
      <div className="container mx-auto px-4">
        {/* Elevated wrapper to separate from page bg */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="
            relative max-w-6xl mx-auto rounded-3xl border border-gray-200/70
            bg-white/95 shadow-xl md:shadow-2xl backdrop-blur-sm
            p-5 sm:p-6 md:p-8 lg:p-10
          "
        >
          {/* soft ambient accents */}
          <div className="pointer-events-none absolute inset-0 rounded-3xl -z-10
                          bg-[radial-gradient(90%_60%_at_10%_10%,#58F96F1a_0%,transparent_40%),radial-gradient(80%_50%_at_95%_15%,#EA1D2214_0%,transparent_35%)]" />

          {/* Heading */}
          <div className="text-center mb-6 md:mb-8">
            <h2 className="font-montserrat font-bold leading-tight text-[#111]
                           text-[22px] sm:text-3xl md:text-4xl lg:text-5xl">
              This Workshop Is Perfect For You If…
              <span className="text-[#1895AD]">
               
              </span>
            </h2>
          </div>

          {/* Audience callouts (not plain cards) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
            {audiences.map((a, i) => (
              <motion.div
                key={a.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: i * 0.08, ease: "easeOut" }}
                className="
                  group relative overflow-hidden rounded-2xl bg-white
                  border border-gray-200 shadow-md hover:shadow-lg
                  transition-all p-4 sm:p-5 md:p-6
                "
              >
                {/* accent bar */}
                <span className="absolute left-0 top-0 h-full w-1.5 bg-[#1895AD]/70 group-hover:bg-[#58F96F] transition-colors rounded-l-2xl" />

                {/* icon + title */}
                <div className="mb-3 flex items-center gap-3">
                  <div className="h-10 w-10 sm:h-11 sm:w-11 rounded-xl bg-[#58F96F]/10 border border-[#58F96F]/30 flex items-center justify-center">
                    <a.icon className="h-5 w-5 text-[#3E646E]" />
                  </div>
                  <h3 className="font-montserrat font-semibold text-[#111] text-base sm:text-lg">
                    {a.title}
                  </h3>
                </div>

                {/* description */}
                <p className="text-base sm:text-[15px] md:text-base text-gray-600 leading-relaxed">
                  {a.description}
                </p>

                {/* micro accent */}
                <div className="pointer-events-none absolute -right-6 -bottom-6 h-20 w-20 rounded-full bg-[#58F96F0d]" />
              </motion.div>
            ))}
          </div>

          {/* Highlighted final message + CTA (mobile-optimized) */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.2 }}
            className="mt-6 md:mt-8"
          >
        
            {/* CTA */}
            <div className="mt-4 md:mt-6 text-center">
              <Button
                onClick={() => {
  window.open("https://rzp.io/rzp/0BhJW7T", "_self");
}}
                size="lg"
                className="
                  bg-[#1895AD] hover:bg-[#90AEC4]/90 text-white
                  font-montserrat font-bold
                  text-sm sm:text-base md:text-lg
                  px-7 sm:px-9 md:px-12 py-4 md:py-5
                  rounded-full shadow-lg hover:shadow-xl transition-all
                "
              >
                Register For Just ₹99
                <span className="line-through ml-2 opacity-70 text-gray-700">₹499</span>
              </Button>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default TargetAudience;
