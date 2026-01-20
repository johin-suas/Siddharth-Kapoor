import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Calendar, Clock, Globe, Radio } from "lucide-react";

declare global {
  interface Window {
    fbq?: (...args: any[]) => void;
  }
}

const instructorHero = "/coach.webp"; // ✅ put coach.webp in /public

const WEBHOOK_URL = "https://offbeatn8n.coachswastik.com/webhook/sid-form";
const UTM_KEY = "lead_utms";

const SHEET_CSV_URL =
  "https://docs.google.com/spreadsheets/d/e/2PACX-1vRBEUzUQQ_karr8w7rEIXcrHK9Gei6cz8medP-8vct1T48Lzx1l3Jg0kJGTLL6myJyR9EaevuPKlp1s/pub?gid=68593137&single=true&output=csv";

const LANGUAGE_TEXT = "Basic English";
const VENUE_TEXT = "Live On Zoom";

function cleanText(text: string): string {
  return text
    .replace(
      /([\u2700-\u27BF]|[\uE000-\uF8FF]|[\uD83C-\uDBFF\uDC00-\uDFFF]|[\u2600-\u26FF]|\u200D|\uFE0F|\u2069|\u2066|\u2068|\u2067)/g,
      ""
    )
    .replace(/\s{2,}/g, " ")
    .trim();
}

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
        cell += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (ch === "," && !inQuotes) {
      row.push(cleanText(cell));
      cell = "";
    } else if ((ch === "\n" || ch === "\r") && !inQuotes) {
      if (ch === "\r" && next === "\n") i++;
      row.push(cleanText(cell));
      cell = "";
      if (row.some((c) => c.length)) rows.push(row);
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

function getUTMs() {
  const empty = {
    utm_source: "",
    utm_medium: "",
    utm_campaign: "",
    utm_content: "",
    utm_term: "",
    gclid: "",
  };

  if (typeof window === "undefined") return empty;

  const params = new URLSearchParams(window.location.search);

  const fromUrl = {
    utm_source: params.get("utm_source") || "",
    utm_medium: params.get("utm_medium") || "",
    utm_campaign: params.get("utm_campaign") || "",
    utm_content: params.get("utm_content") || "",
    utm_term: params.get("utm_term") || "",
    gclid: params.get("gclid") || "",
  };

  const saved = localStorage.getItem(UTM_KEY);

  // Save first time we see UTMs (even if blank it’s okay; but prefer saving only when any exists)
  const hasAny =
    !!fromUrl.utm_source ||
    !!fromUrl.utm_medium ||
    !!fromUrl.utm_campaign ||
    !!fromUrl.utm_content ||
    !!fromUrl.utm_term ||
    !!fromUrl.gclid ;

  if (!saved && hasAny) localStorage.setItem(UTM_KEY, JSON.stringify(fromUrl));

  // Prefer URL values, fallback to storage
  try {
    const stored = saved ? JSON.parse(saved) : {};
    return {
      utm_source: fromUrl.utm_source || stored.utm_source || "",
      utm_medium: fromUrl.utm_medium || stored.utm_medium || "",
      utm_campaign: fromUrl.utm_campaign || stored.utm_campaign || "",
      utm_content: fromUrl.utm_content || stored.utm_content || "",
      utm_term: fromUrl.utm_term || stored.utm_term || "",
      gclid: fromUrl.gclid || stored.gclid || "",
    };
  } catch {
    return fromUrl;
  }
}

const Hero = () => {
  const [dateText, setDateText] = useState<string>("Loading…");
  const [timeText, setTimeText] = useState<string>("Loading…");
  const [submitting, setSubmitting] = useState(false);

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    profession: "",
    age: "",
  });

  // ✅ capture UTMs on load
  useEffect(() => {
    getUTMs();
  }, []);

  // fetch date/time from sheet
  useEffect(() => {
    let isMounted = true;

    (async () => {
      try {
        const res = await fetch(SHEET_CSV_URL, { cache: "no-store" });
        const csv = await res.text();
        const rows = parseCsv(csv);

        const headerIdx = rows.findIndex(
          (r) =>
            r.some((c) => /(^|\s)date(\s|$)/i.test(c)) &&
            r.some((c) => /(^|\s)time(\s|$)/i.test(c))
        );

        if (headerIdx >= 0) {
          const header = rows[headerIdx].map((h) => h.toLowerCase());
          const dateIdx = header.findIndex((h) => h.includes("date"));
          const timeIdx = header.findIndex((h) => h.includes("time"));

          const data =
            rows.slice(headerIdx + 1).find((r) => r.some((c) => c?.trim().length)) ?? [];

          const dateVal = data?.[dateIdx]?.trim() || "Date TBA";
          const timeVal = data?.[timeIdx]?.trim() || "Time TBA";

          if (isMounted) {
            setDateText(dateVal);
            setTimeText(timeVal);
          }
        } else if (isMounted) {
          setDateText("Date TBA");
          setTimeText("Time TBA");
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

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;

    setSubmitting(true);

    const utms = getUTMs();

    const payload = {
      fullName: form.fullName,
      email: form.email,
      phone: form.phone,
      profession: form.profession,
      age: form.age,
      ...utms,
      page_url: typeof window !== "undefined" ? window.location.href : "",
      ts: new Date().toISOString(),
    };

    // store locally
    localStorage.setItem("lead_form", JSON.stringify(payload));

    // send to webhook (don’t block redirect if it fails)
    try {
      await fetch(WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        keepalive: true,
      });
    } catch (err) {
      console.error("Webhook failed:", err);
    }

    // optional tracking
    try {
      if (window.fbq) {
        window.fbq("track", "Lead", {
          value: 99,
          currency: "INR",
          content_name: "AI Trading Workshop",
        });
      }
    } catch {
      // ignore
    }

    // redirect to Razorpay
const attribution = getUTMs();

const payUrl =
  "https://pages.razorpay.com/pl_RYqKTpXZMimj55/view" +
  `?name=${encodeURIComponent(form.fullName)}` +
  `&email=${encodeURIComponent(form.email)}` +
  `&phone=${encodeURIComponent(form.phone)}` +
  `&utm_source=${encodeURIComponent(attribution.utm_source)}` +
  `&utm_medium=${encodeURIComponent(attribution.utm_medium)}` +
  `&utm_campaign=${encodeURIComponent(attribution.utm_campaign)}` +
  `&utm_content=${encodeURIComponent(attribution.utm_content)}` +
  `&utm_term=${encodeURIComponent(attribution.utm_term)}` +
  `&gclid=${encodeURIComponent(attribution.gclid)}`;

window.location.href = payUrl;

  };

  return (
    <section className="relative overflow-hidden bg-white py-8 md:py-16 text-black">
      <div className="container mx-auto px-4">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="text-center mb-8"
        >
          <h1
            className="font-montserrat font-extrabold tracking-tight text-[#A43920] leading-[1.05]
                       text-[34px] sm:text-4xl md:text-5xl lg:text-6xl mb-4"
          >
            Let AI Guide Your Trading Decisions
          </h1>

          <p className="text-[15px] sm:text-base md:text-lg font-semibold text-gray-700 mb-7 max-w-4xl mx-auto">
            Discover a structured, proven approach to identify winning setups faster.
          </p>
        </motion.div>

        {/* Main Grid */}
        <div className="grid lg:grid-cols-2 gap-8 items-start max-w-6xl mx-auto">
          {/* Instructor */}
          <motion.div
            initial={{ opacity: 0, x: -26 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.55, delay: 0.15 }}
            className="relative"
          >
            <div className="rounded-3xl overflow-hidden shadow-xl border border-gray-200">
              <img
                src={instructorHero}
                alt="Siddharth Kapoor - Trading Instructor"
                className="w-full h-auto object-cover"
                width={900}
                height={1100}
                loading="eager"
                fetchPriority="high"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-[#f9f9f9]/95 text-black p-4 md:p-6 border-t border-gray-200">
                <h3 className="font-montserrat font-bold text-xl md:text-2xl mb-1">
                  Siddharth Kapoor
                </h3>
                <p className="text-sm md:text-base text-gray-800">With 5+ yrs in markets</p>
                <p className="text-xs md:text-sm text-gray-600">
                  He has deep exposure to diverse trade setup
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Column */}
          <motion.div
            initial={{ opacity: 0, x: 26 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.55, delay: 0.2 }}
            className="space-y-6"
          >
            {/* Workshop Details */}
            <div className="rounded-3xl border border-gray-200 shadow-sm p-5 md:p-6 bg-white">
              <h2 className="text-2xl md:text-3xl font-montserrat font-extrabold text-black mb-6">
                Workshop Details
              </h2>

              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: "Date", value: dateText, Icon: Calendar },
                  { label: "Time", value: timeText, Icon: Clock },
                  { label: "Language", value: LANGUAGE_TEXT, Icon: Globe },
                  { label: "Venue", value: VENUE_TEXT, Icon: Radio },
                ].map(({ label, value, Icon }) => (
                  <div
                    key={label}
                    className="rounded-2xl border border-[#2a2a2a] bg-[#141414] text-white p-4 md:p-5 flex flex-col items-center text-center"
                  >
                    <div className="mb-3 rounded-xl border border-[#2a2a2a] bg-[#101010] p-3">
                      <Icon className="w-5 h-5 text-[#A43920]" />
                    </div>

                    <p className="text-xs md:text-sm font-semibold opacity-80 uppercase tracking-wide">
                      {label}
                    </p>

                    <p className="mt-1 text-sm md:text-base font-bold">{value}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Form */}
            <div className="rounded-3xl border border-gray-200 shadow-md bg-[#FFF7E6] p-5 md:p-6">
              <h3 className="text-xl md:text-2xl font-montserrat font-extrabold text-center mb-5">
                Fill Your Details
              </h3>

              <form onSubmit={onSubmit} className="space-y-4" id="register">
                <div>
                  <label className="block text-sm font-semibold mb-2">Full Name *</label>
                  <input
                    required
                    value={form.fullName}
                    onChange={(e) => setForm((p) => ({ ...p, fullName: e.target.value }))}
                    placeholder="Enter your full name"
                    className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 outline-none focus:border-gray-400"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold mb-2">Email Address *</label>
                    <input
                      required
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                      placeholder="Enter your email"
                      className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 outline-none focus:border-gray-400"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-2">Phone Number *</label>
                    <input
                      required
                      inputMode="numeric"
                      value={form.phone}
                      onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
                      placeholder="9876543210"
                      className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 outline-none focus:border-gray-400"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-2">Profession *</label>
                    <select
                      required
                      value={form.profession}
                      onChange={(e) => setForm((p) => ({ ...p, profession: e.target.value }))}
                      className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 outline-none focus:border-gray-400"
                    >
                      <option value="" disabled>
                        Select your profession
                      </option>
                      <option value="Business Owner / Entrepreneur">Business Owner / Entrepreneur</option>
                      <option value="Working Professional">Working Professional</option>
                      <option value="Freelancer / Self-Employed">Freelancer / Self-Employed</option>
                      <option value="Student / Recent Graduate">Student / Recent Graduate</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full rounded-xl py-3.5 font-extrabold text-white bg-[#3E646E] hover:opacity-95 transition disabled:opacity-60"
                >
                  {submitting ? "Submitting..." : "Register For Just ₹99"}
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
