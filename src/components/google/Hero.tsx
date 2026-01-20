import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Clock3, Globe, MapPin, CalendarDays } from "lucide-react";
import { Button } from "@/components/ui/button";
import instructorHero from "@/assets/coach.jpg";

/** ─── Sheet CSV (same tab as your screenshot) ─────────────────────────────── */
const SHEET_CSV_URL =
  "https://docs.google.com/spreadsheets/d/e/2PACX-1vRBEUzUQQ_karr8w7rEIXcrHK9Gei6cz8medP-8vct1T48Lzx1l3Jg0kJGTLL6myJyR9EaevuPKlp1s/pub?gid=68593137&single=true&output=csv";

/** Clean stray emoji/controls and extra spaces */
function cleanText(text: string): string {
  return text
    .replace(
      /([\u2700-\u27BF]|[\uE000-\uF8FF]|[\uD83C-\uDBFF\uDC00-\uDFFF]|[\u2600-\u26FF]|\u200D|\uFE0F|\u2069|\u2066|\u2068|\u2067)/g,
      ""
    )
    .replace(/\s{2,}/g, " ")
    .trim();
}

/** RFC4180-ish CSV parser (handles quotes & commas inside quotes) */
function parseCsv(text: string): string[][] {
  const rows: string[][] = [];
  let cell = "";
  let row: string[] = [];
  let inQuotes = false;

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    const next = text[i + 1];

    if (ch === '"') {
      if (inQuotes && next === '"') {
        cell += '"'; // escaped "
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (ch === "," && !inQuotes) {
      row.push(cleanText(cell));
      cell = "";
    } else if ((ch === "\n" || ch === "\r") && !inQuotes) {
      if (ch === "\r" && next === "\n") i++; // CRLF
      row.push(cleanText(cell));
      cell = "";
      if (row.some((c) => c.length)) rows.push(row); // keep non-empty rows
      row = [];
    } else {
      cell += ch;
    }
  }
  if (cell.length || row.length) {
    row.push(cleanText(cell));
    if (row.some((c) => c.length)) rows.push(row);
  }
  return rows;
}

/** Static fields */
const LANGUAGE_TEXT = "Basic English";
const VENUE_TEXT = "Live On Zoom";
const PRICE_NOW = "₹99";
const PRICE_OLD = "₹499";
const SEBI_ID = "INH000022297";

const Hero = () => {
  const [dateText, setDateText] = useState<string>("Loading…");
  const [timeText, setTimeText] = useState<string>("Loading…");

  useEffect(() => {
    let isMounted = true;

    (async () => {
      try {
        const res = await fetch(SHEET_CSV_URL, { cache: "no-store" });
        const csv = await res.text();
        const rows = parseCsv(csv);

        // Find the header row that contains both "Date" and "Time"
        const headerIdx = rows.findIndex(
          (r) =>
            r.some((c) => /(^|\s)date(\s|$)/i.test(c)) &&
            r.some((c) => /(^|\s)time(\s|$)/i.test(c))
        );

        if (headerIdx >= 0) {
          const header = rows[headerIdx].map((h) => h.toLowerCase());
          const dateIdx = header.findIndex((h) => h.includes("date"));
          const timeIdx = header.findIndex((h) => h.includes("time"));
          // Next non-empty row after header = data
          const data =
            rows.slice(headerIdx + 1).find((r) => r.some((c) => c?.trim().length)) ??
            [];

          const dateVal = data?.[dateIdx]?.trim() || "Date TBA";
          const timeVal = data?.[timeIdx]?.trim() || "Time TBA";

          if (isMounted) {
            setDateText(dateVal);
            setTimeText(timeVal);
          }
        } else {
          if (isMounted) {
            setDateText("Date TBA");
            setTimeText("Time TBA");
          }
        }
      } catch {
        if (isMounted) {
          setDateText("Date TBA");
          setTimeText("Time TBA");
        }
      }
    })();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <section className="relative overflow-hidden bg-white py-12 md:py-20 text-black">
      <div className="container mx-auto px-4">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8"
        >
          {/* Top Badge */}
          <div className="inline-block bg-[#f4f4f4] text-black px-6 py-2 rounded-full mb-6 font-montserrat font-semibold border border-gray-300">
            Most Professionals Don’t Have Hours To Analyze Endless Charts
          </div>

          {/* Headline */}
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-montserrat font-bold mb-6 leading-tight text-black">
            Learn <span className="text-[#A48B2D]">How To Use AI</span> To Make Smarter, More Profitable{" "}
            <br className="hidden md:block" />
            Trading Decisions – <span className="text-[#A43920]">In Just 2 Days.</span>
          </h1>

          {/* Subhead */}
          <p className="text-lg md:text-xl text-gray-700 mb-8 max-w-4xl mx-auto">
            Discover a rule-based, AI-powered trading system that helps you identify better opportunities,
            reduce emotional mistakes, and trade with clarity and confidence in any market.
          </p>

          {/* Checklist */}
          <div className="grid grid-cols-2 gap-4 md:flex md:flex-wrap md:justify-center md:gap-8 mb-12 text-gray-800">
            <div className="flex items-center gap-2 justify-center md:justify-start col-span-1">
              <CheckCircle2 className="text-[#A43920] w-5 h-5" />
              <span className="text-xs md:text-base font-semibold">No experience needed</span>
            </div>
            <div className="flex items-center gap-2 justify-center md:justify-start col-span-1">
              <CheckCircle2 className="text-[#A43920] w-5 h-5" />
              <span className="text-xs md:text-base font-semibold">Spend just 15 mins/day</span>
            </div>
            <div className="flex items-center gap-2 justify-center md:justify-start col-span-2 md:col-span-1">
              <CheckCircle2 className="text-[#A43920] w-5 h-5" />
              <span className="text-xs md:text-base font-semibold">
                No need to trade or invest manually ever again
              </span>
            </div>
          </div>
        </motion.div>

        {/* Main Grid */}
        <div className="grid lg:grid-cols-2 gap-8 items-center max-w-6xl mx-auto">
          {/* Instructor Section */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="rounded-3xl overflow-hidden shadow-xl border border-gray-200">
              <img
                src={instructorHero}
                alt="Siddharth Kapoor - Trading Instructor"
                className="w-full h-auto object-cover"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-[#f9f9f9]/95 text-black p-4 md:p-6 border-t border-gray-200">
                <h3 className="font-montserrat font-bold text-xl md:text-2xl mb-1">Siddharth Kapoor</h3>
                <p className="text-sm md:text-base text-gray-800">With 5+ yrs in markets</p>
                <p className="text-xs md:text-sm text-gray-600">He has deep exposure to diverse trade setup</p>
              </div>
            </div>
          </motion.div>

          {/* Workshop Info Card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="bg-[#FFF7E6] rounded-3xl shadow-md p-6 md:p-8 border border-gray-300"
          >
            <h2 className="text-2xl md:text-3xl font-montserrat font-bold text-[#A43920] mb-6">
              Workshop Details
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8 text-gray-800">
              <div className="flex items-center gap-3 rounded-2xl border border-gray-300 p-4">
                <CalendarDays className="w-5 h-5 shrink-0 text-[#A43920]" />
                <div>
                  <p className="text-sm text-gray-600">Date</p>
                  <p className="text-base font-semibold">{dateText}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-2xl border border-gray-300 p-4">
                <Clock3 className="w-5 h-5 shrink-0 text-[#A43920]" />
                <div>
                  <p className="text-sm text-gray-600">Time</p>
                  <p className="text-base font-semibold">{timeText}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-2xl border border-gray-300 p-4">
                <Globe className="w-5 h-5 shrink-0 text-[#A43920]" />
                <div>
                  <p className="text-sm text-gray-600">Language</p>
                  <p className="text-base font-semibold">{LANGUAGE_TEXT}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-2xl border border-gray-300 p-4">
                <MapPin className="w-5 h-5 shrink-0 text-[#A43920]" />
                <div>
                  <p className="text-sm text-gray-600">Venue</p>
                  <p className="text-base font-semibold">{VENUE_TEXT}</p>
                </div>
              </div>
            </div>

            {/* CTA */}
            <div className="rounded-2xl overflow-hidden border border-gray-300 bg-[#F4E3A2]">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 md:p-5">
                <p className="text-lg md:text-xl font-montserrat text-black">
                  Register For Just <span className="font-extrabold">{PRICE_NOW}</span>{" "}
                  <span className="line-through text-gray-600">{PRICE_OLD}</span>
                </p>
                <Button
                  onClick={() => {
                    window.open("https://rzp.io/rzp/0BhJW7T", "_self");
                  }}
                  size="lg"
                  className="w-full sm:w-auto rounded-full font-semibold bg-[#A43920] hover:bg-[#8c301b] text-white"
                >
                  Register Now
                </Button>
              </div>
            </div>

            {/* SEBI note */}
            <div className="mt-4 flex items-center justify-center sm:justify-start gap-2 text-sm text-gray-700">
              <div className="rounded-full border px-3 py-1 border-gray-300">
                <span>SEBI Registered :</span> <span className="font-semibold">{SEBI_ID}</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
