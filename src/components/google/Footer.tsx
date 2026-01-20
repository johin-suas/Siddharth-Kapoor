import { Award } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-muted/30 py-12 border-t border-border">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto text-center">
          {/* <h2 className="font-montserrat font-bold text-4xl text-primary mb-8" style={{ fontFamily: 'Georgia, serif' }}>
            Mudita
          </h2> */}

          <div className="bg-accent text-accent-foreground rounded-2xl p-4 inline-flex items-center gap-3 mb-6">
            <div className="bg-secondary/20 w-12 h-12 rounded-full flex items-center justify-center">
              <Award className="w-6 h-6 text-secondary" />
            </div>
            <p className="font-montserrat font-bold text-lg">SEBI Registered Analyst : INH000022297</p>
          </div>

          <p className="text-sm text-foreground/70 mb-6">
            601, Salasar Braj Bhumi Vrindavan, Maxus Mall Road, OPPOSITE MAXUS MALL, Bhayandar West, Mira Bhayandar, Thane, 401101, Maharashtra, India. Phone: 9987561437
          </p>

          

          <div className="bg-card rounded-2xl p-8 border border-border text-left">
            <h3 className="font-montserrat font-bold text-lg text-accent mb-4">DISCLAIMER</h3>
            
            <div className="space-y-4 text-sm text-foreground/70 leading-relaxed">
              <p>
                <strong className="text-foreground">Disclaimer:This workshop is strictly for educational and informational purposes only. We are not a registered investment advisor, broker, or financial institution, and the content shared during this program does not constitute financial advice, investment advice, trading advice, or any other kind of professional advice.
Any examples, demonstrations, or case studies shown are purely for educational illustration. They do not represent recommendations to buy, sell, or hold any financial instrument, nor do they guarantee results or profits of any kind.
All financial activities, including trading or investing, carry risk — including the possible loss of principal capital. Past performance, backtesting, or simulations do not guarantee future outcomes. You are solely responsible for your financial decisions, and we strongly recommend consulting a licensed financial advisor or registered professional before acting on any financial matter.
By participating in this workshop, you acknowledge that:
You are attending for educational purposes only.
No part of this program should be taken as financial, legal, or tax advice.
You are fully responsible for your actions and results.</strong> </p>
            </div>
            <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-poppins text-xs sm:text-sm text-black/60">
            © {new Date().getFullYear()} Siddharth Kapoor. All rights reserved. Powered by Adx Media Advertising LLP . Marketing Partner : Offbeat Culture Private Limited
          </p>
          <a href="#top" className="font-poppins text-xs sm:text-sm underline decoration-khaki/50 hover:text-khaki">
            Back to top
          </a>
        </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
