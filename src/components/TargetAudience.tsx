import { motion } from "framer-motion";
import { Briefcase, GraduationCap, BarChart3 } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Audience {
  onCTAClick?: () => void;
}

const TargetAudience = ({ onCTAClick }: Audience) => {
  const audiences = [
    {
      icon: Briefcase,
      title: "Working Professional / Business Owner",
      description:
        "You’re a working professional or business owner who doesn’t have hours for screens and charts.",
    },
    {
      icon: GraduationCap,
      title: "Beginner Trader",
      description:
        "You’re a beginner who feels confused by data and wants a step-by-step roadmap.",
    },
    {
      icon: BarChart3,
      title: "Experienced Trader",
      description:
        "You’re experienced but want more structure, discipline, and clarity in your approach.",
    },
  ];

  const goToRegister = () => {
    // Prefer smooth scroll to form
    const el = document.getElementById("register");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    else onCTAClick?.(); // fallback if you already handle it elsewhere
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
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="
            relative max-w-6xl mx-auto rounded-3xl
            border border-gray-200 shadow-sm
            bg-[#FFF7E6]
            p-5 sm:p-6 md:p-8 lg:p-10
          "
        >
        

          {/* Heading */}
          <div className="text-center mb-6 md:mb-8">
            <h2 className="font-montserrat font-extrabold leading-tight text-[#111]
                           text-[22px] sm:text-3xl md:text-4xl lg:text-5xl">
              This Workshop Is Perfect For You If…
            </h2>
            <p className="mt-3 text-sm sm:text-base text-gray-700 font-medium max-w-3xl mx-auto">
              You want a structured approach that saves time and removes guesswork.
            </p>
          </div>

          {/* Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
            {audiences.map((a, i) => (
              <motion.div
                key={a.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: i * 0.07, ease: "easeOut" }}
                className="
                  relative rounded-2xl bg-white
                  border border-gray-200
                  shadow-sm hover:shadow-md transition
                  p-5 md:p-6
                "
              >
                {/* Accent bar */}
                <span className="absolute left-0 top-0 h-full w-1.5 bg-[#A43920] rounded-l-2xl" />

                {/* icon + title */}
                <div className="mb-3 flex items-center gap-3">
                  <div className="h-11 w-11 rounded-xl bg-white border border-gray-200 flex items-center justify-center">
                    <a.icon className="h-5 w-5 text-[#A43920]" />
                  </div>
                  <h3 className="font-montserrat font-semibold text-[#111] text-base sm:text-lg">
                    {a.title}
                  </h3>
                </div>

                {/* description */}
                <p className="text-[15px] sm:text-base text-gray-700 leading-relaxed">
                  {a.description}
                </p>
              </motion.div>
            ))}
          </div>

          {/* CTA */}
          <div className="mt-7 md:mt-10 text-center">
            <Button
              onClick={() => {
                window.fbq?.("track", "Lead", {
                  content_name: "AI Trading Workshop - Target Audience CTA",
                });
                goToRegister();
              }}
              size="lg"
              className="
                bg-[#3E646E] hover:bg-[#355860] text-white
                font-montserrat font-extrabold
                text-sm sm:text-base md:text-lg
                px-7 sm:px-10 md:px-12 py-4 md:py-5
                rounded-full shadow-md hover:shadow-lg transition-all
              "
            >
              Register to Reserve ₹99
              <span className="line-through ml-2 opacity-80 text-gray-300">₹499</span>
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
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default TargetAudience;
