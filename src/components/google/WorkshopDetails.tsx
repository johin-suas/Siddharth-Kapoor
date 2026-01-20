import { useEffect, useMemo, useState } from "react";
import { motion, type Variants } from "framer-motion";
import { Calendar, Clock, Globe, Radio } from "lucide-react";
import { Button } from "@/components/ui/button";

const container: Variants = {
  hidden: { opacity: 0, y: 12 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: "easeOut",
      when: "beforeChildren",
      staggerChildren: 0.06,
    },
  },
};

const item: Variants = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.35, ease: "easeOut" } },
};

interface WorkshopProps {
  onCTAClick?: () => void; // optional so it doesn't block usage elsewhere
}

/** 👇 Use the CSV endpoint of the same tab (gid=68593137) */
const SHEET_CSV_URL =
  "https://docs.google.com/spreadsheets/d/e/2PACX-1vRBEUzUQQ_karr8w7rEIXcrHK9Gei6cz8medP-8vct1T48Lzx1l3Jg0kJGTLL6myJyR9EaevuPKlp1s/pub?gid=68593137&single=true&output=csv";

/** Utility: Remove emojis, invisible controls, and excess spaces */
function cleanText(text: string): string {
  return text
    .replace(
      /([\u2700-\u27BF]|[\uE000-\uF8FF]|[\uD83C-\uDBFF\uDC00-\uDFFF]|[\u2600-\u26FF]|\u200D|\uFE0F|\u2069|\u2066|\u2068|\u2067)/g,
      ""
    )
    .replace(/\s{2,}/g, " ")
    .trim();
}

/** RFC4180-ish CSV parser that handles quotes and commas inside quotes */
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
        cell += '"'; // escaped quote
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (ch === "," && !inQuotes) {
      row.push(cleanText(cell));
      cell = "";
    } else if ((ch === "\n" || ch === "\r") && !inQuotes) {
      if (ch === "\r" && next === "\n") i++; // handle CRLF
      row.push(cleanText(cell));
      cell = "";
      if (row.some((c) => c.length)) rows.push(row); // keep only non-empty rows
      row = [];
    } else {
      cell += ch;
    }
  }
  // flush final cell/row
  if (cell.length || row.length) {
    row.push(cleanText(cell));
    if (row.some((c) => c.length)) rows.push(row);
  }
  return rows;
}

const WorkshopDetails = ({ onCTAClick }: WorkshopProps) => {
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

          // Next non-empty row after header = data row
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

  const details = useMemo(
    () => [
      { icon: Calendar, label: "Date", value: dateText },
      { icon: Clock, label: "Time", value: timeText },
      { icon: Globe, label: "Language", value: "Basic English" },
      { icon: Radio, label: "Venue", value: "Live On Zoom" },
    ],
    [dateText, timeText]
  );

  return (
    <section className="py-10 md:py-14 bg-gradient-to-br from-[#000000] via-[#111111] to-[#1a1a1a] text-gray-100">
      <div className="container mx-auto px-4">
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="max-w-5xl mx-auto"
        >
          {/* Heading */}
          <motion.h2
            variants={item}
            className="text-2xl md:text-4xl font-montserrat font-bold text-[#1895AD] text-center mb-6"
          >
            Workshop Details
          </motion.h2>

          {/* Divider */}
          <motion.div
            variants={item}
            className="mx-auto mb-6 h-px w-20 bg-gradient-to-r from-transparent via-[#1895AD] to-transparent"
          />

          {/* Cards */}
          <motion.div
            variants={item}
            className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 mb-6"
          >
            {details.map((detail) => (
              <motion.div
                key={detail.label}
                variants={item}
                whileHover={{ y: -3 }}
                className="group bg-[#1c1c1c]/80 rounded-xl p-4 md:p-5 shadow-lg border border-gray-800 hover:border-[#1895AD]/50 transition-all"
              >
                <div className="bg-[#2a2a2a] w-10 h-10 md:w-11 md:h-11 rounded-lg flex items-center justify-center mb-2.5 md:mb-3 border border-gray-800 group-hover:border-[#58F96F]/40 transition-colors">
                  <detail.icon className="w-5 h-5 text-[#1895AD]" />
                </div>
                <h3 className="font-montserrat font-semibold text-white text-sm md:text-base mb-0.5 md:mb-1">
                  {detail.label}
                </h3>
                <p className="text-white font-medium text-sm md:text-sm">
                  {detail.value}
                </p>
              </motion.div>
            ))}
          </motion.div>

          {/* CTA */}
          <motion.div variants={item} className="text-center">
            <Button
              onClick={() => {
                if (onCTAClick) onCTAClick();
                window.open("https://rzp.io/rzp/0BhJW7T", "_self");
              }}
              size="lg"
              className="bg-[#1895AD] hover:bg-[#1895AD]/90 text-white font-montserrat font-bold text-base md:text-lg px-8 md:px-10 py-5 rounded-full shadow-lg hover:shadow-xl transition-all"
            >
              Register For Just ₹99
              <span className="line-through ml-2 opacity-70 text-gray-700">
                ₹499
              </span>
            </Button>
            <p className="text-gray-400 font-semibold mt-3">
              *No Coding Knowledge Needed*
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default WorkshopDetails;
