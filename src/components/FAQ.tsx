import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";

interface Faq {
  onCTAClick: () => void;
}

const FAQ = ({ onCTAClick }: Faq) => {
  const faqs = [
    {
      question: "How can I join the workshop?",
      answer:
        "Simply click on the registration button and complete the payment process. You'll receive the Zoom link via email before the workshop starts.",
    },
    {
      question: "Will I get the recording of the workshop?",
      answer:
        "The workshop recordings are available only if you opt in for the recording add-on at checkout. It is not included by default.",
    },
    {
      question: "Will I get reminders before the workshop begins?",
      answer:
        "Absolutely! You'll receive email and WhatsApp reminders 24 hours and 1 hour before each session.",
    },
    {
      question: "Will it be in English or Hindi or both?",
      answer:
        "The workshop will be conducted in basic English, making it easy to understand for everyone.",
    },
    {
      question: "Do I need prior trading knowledge?",
      answer: "No, we’ll start with the basics and build step-by-step.",
    },
    {
      question: "Can I ask questions during the workshop?",
      answer:
        "Yes! We encourage active participation. You can ask questions throughout the workshop sessions.",
    },
  ];

  const goToRegister = () => {
    const el = document.getElementById("register");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    else onCTAClick?.();
  };

  return (
    <section className="py-12 md:py-20 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-montserrat font-extrabold text-[#111] mb-3">
            Still Have Questions?
          </h2>
          <p className="text-base sm:text-lg font-semibold text-[#A43920]">
            We're Here To Answer!
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto mb-12"
        >
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="bg-card border border-border rounded-2xl px-6 shadow-sm hover:shadow-md transition-shadow"
              >
                <AccordionTrigger className="text-left font-montserrat font-semibold text-foreground hover:text-[#A43920]">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-foreground/70 leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <Button
            onClick={() => {
              window.fbq?.("track", "Lead", {
                content_name: "AI Trading Workshop - FAQ CTA",
              });
              goToRegister();
            }}
            size="lg"
            className="bg-[#3E646E] hover:bg-[#355860] text-white font-montserrat font-extrabold text-base sm:text-lg
                       px-10 sm:px-12 py-5 sm:py-6 rounded-full shadow-md hover:shadow-lg transition-all"
          >
            Register Now
          </Button>

          <p className="mt-3 text-[13px] sm:text-sm text-gray-700">
            <span className="text-[#A43920] font-semibold">Limited seats</span> • Reserve your spot now
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default FAQ;
