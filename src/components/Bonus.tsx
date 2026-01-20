import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import bonusWorkshop from "@/assets/bonus-workshop.jpg";

interface BonusProps {
  onCTAClick: () => void;
}

const Bonus = ({ onCTAClick }: BonusProps) => {
  
  return (
    <section className="relative py-10 md:py-16 bg-[#f8fafb]">
      {/* Section separator from previous block */}
      <div className="absolute inset-x-0 -top-4 h-8">
        <div className="mx-auto h-full max-w-6xl rounded-b-3xl bg-gradient-to-b from-black/5 to-transparent" />
      </div>

      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="text-center mb-6 md:mb-10"
        >
          <h2
            className="font-montserrat font-bold leading-tight mb-2
                       text-[22px] sm:text-3xl md:text-4xl"
            style={{ color: "#1895AD" }}
          >
            Wait! You'll Also Get Access To Bonuses Worth ₹2800 For FREE
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-gray-600">
            If you register for the workshop right now!
          </p>
          {/* subtle underline accent */}
          <div className="mx-auto mt-4 h-px w-24 bg-gradient-to-r from-transparent via-[#1895AD] to-transparent" />
        </motion.div>

        {/* Bonus Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="max-w-4xl mx-auto"
        >
          <article className="overflow-hidden rounded-2xl md:rounded-3xl border border-gray-200 bg-white shadow-md md:shadow-lg">
            <div className="overflow-hidden">
              <img
                src={bonusWorkshop}
                alt="Bonus Workshop Content"
                className="w-full h-44 sm:h-60 md:h-80 object-cover"
              />
            </div>

            <div className="p-5 sm:p-7 md:p-10">
              <h3
                className="font-montserrat font-semibold mb-3 md:mb-4
                           text-xl sm:text-2xl md:text-3xl"
                style={{ color: "#1895AD" }}
              >
                Prompts to Identify High Growth Sectors with AI
              </h3>

              <p className="text-[16px] sm:text-[15px] md:text-base text-gray-700 leading-relaxed mb-5 md:mb-7">
                Allows you to identify high growth sectors in Indian market and spot
                investment opportunities with help of deeply researched reports by AI
                backed by data.
              </p>

              <div
                className=" px-4 py-3 md:px-5 md:py-4 text-center text-black font-montserrat font-bold mb-5 md:mb-7"
              >
                Bonus Worth Rs. 2800
              </div>

              <Button
                onClick={() => {
  if (window.fbq) {
    window.fbq("track", "AddToCart", {
      value: 99,
      currency: "INR",
      content_name: "AI Trading Workshop",
      content_type: "product",
      content_ids: ["ai-trading-workshop"],
    });
  }
  window.open("https://rzp.io/rzp/bihQtoJ3", "_self");
}}
                size="lg"
                className="w-full bg-[#1895AD] hover:bg-[#90AEC4]/90 text-white
                           font-montserrat font-bold
                           text-sm sm:text-base md:text-lg
                           py-4 sm:py-5 md:py-6 rounded-full shadow-lg hover:shadow-xl transition-all"
              >
                Grab This One-Time Opportunity For Just ₹99
              
              </Button>
            </div>
          </article>
        </motion.div>
      </div>
    </section>
  );
};

export default Bonus;
