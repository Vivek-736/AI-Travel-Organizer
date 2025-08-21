"use client";

import React, { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Confetti from "react-confetti";
import { Check, Plane, Map, Shield, Crown, Sparkles, Star, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";

/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/ban-ts-comment */

function useWindowSize() {
  const [size, setSize] = useState({ width: 0, height: 0 });
  useEffect(() => {
    function onResize() {
      setSize({ width: window.innerWidth, height: window.innerHeight });
    }
    onResize();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);
  return size;
}

const tiers = [
  {
    name: "Starter",
    icon: Plane,
    priceMonthly: 0,
    priceYearly: 0,
    blurb: "Plan smarter trips with AI basics.",
    cta: "Get Started",
    popular: false,
    features: [
      "3 itineraries/month",
      "Essential destination insights",
      "GPT-powered day plans (lite)",
      "Export to PDF",
    ],
  },
  {
    name: "Pro",
    icon: Sparkles,
    priceMonthly: 19,
    priceYearly: 190,
    blurb: "Deeper planning + live sync.",
    cta: "Start Pro Trial",
    popular: true,
    features: [
      "Unlimited itineraries",
      "Real-time flight & hotel suggestions",
      "Offline smart maps",
      "Calendar sync (Google/Apple)",
      "Auto budget tracking",
    ],
  },
  {
    name: "Team",
    icon: Users,
    priceMonthly: 49,
    priceYearly: 490,
    blurb: "Plan together without chaos.",
    cta: "Invite Your Team",
    popular: false,
    features: [
      "Shared workspaces",
      "Role-based permissions",
      "Version history",
      "Approval workflows",
      "Priority support",
    ],
  },
  {
    name: "Enterprise",
    icon: Crown,
    priceMonthly: 0,
    priceYearly: 0,
    blurb: "Security, scale, and SLAs.",
    cta: "Contact Sales",
    popular: false,
    features: [
      "SSO/SAML & SCIM",
      "Custom data residency",
      "Onboarding & training",
      "24/7 dedicated support",
      "Custom integrations",
    ],
  },
];

export default function PricingPage() {
  const [yearly, setYearly] = useState(true);
  const [showConfetti, setShowConfetti] = useState(true);
  const { width, height } = useWindowSize();

  useEffect(() => {
    const t = setTimeout(() => setShowConfetti(false), 3500);
    return () => clearTimeout(t);
  }, []);

  const accent = "from-blue-600 via-blue-500 to-blue-400";

  const headerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.98 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { delay: 0.12 * i, duration: 0.5, ease: "easeOut" },
    }),
  };

  const computedTiers = useMemo(() => {
    return tiers.map((t) => ({
      ...t,
      price: t.name === "Enterprise" || t.name === "Starter"
        ? t.name === "Enterprise" ? "Custom" : "Free"
        : yearly
          ? `$${t.priceYearly}/yr`
          : `$${t.priceMonthly}/mo`,
      footNote:
        t.name === "Enterprise"
          ? "Tailored solutions."
          : yearly
          ? "2 months free billed annually"
          : "Billed monthly",
    }));
  }, [yearly]);

  return (
    <div className="min-h-screen w-full bg-white text-black">
      <AnimatePresence>
        {showConfetti && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 pointer-events-none z-50">
            <Confetti width={width} height={height} numberOfPieces={250} recycle={false} gravity={0.25} />
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative isolate overflow-hidden">
        <div className={`absolute -top-48 left-1/2 -z-10 h-[28rem] w-[56rem] -translate-x-1/2 rounded-full bg-gradient-to-br ${accent} opacity-15 blur-3xl`} />
      </div>

      <header className="mx-auto max-w-6xl px-6 pt-14 pb-10">
        <motion.div variants={headerVariants} initial="hidden" animate="visible" className="text-center">
          <Badge className="rounded-full bg-black text-white px-3 py-1 text-xs tracking-wide">AI Travel Organizer</Badge>
          <h1 className="mt-4 text-4xl md:text-6xl font-extrabold tracking-tight">
            Plans for <span className="bg-clip-text text-transparent bg-gradient-to-r from-black via-blue-700 to-black">every journey</span>
          </h1>
          <p className="mt-4 text-lg text-neutral-600">
            Craft stunning itineraries, sync with your calendar, and explore smarter with real-time AI.
          </p>

          <div className="mt-6 inline-flex items-center gap-3 rounded-2xl border border-neutral-200 bg-white/80 px-4 py-2 shadow-sm backdrop-blur supports-[backdrop-filter]:bg-white/60">
            <span className={`text-sm ${!yearly ? "font-semibold" : "text-neutral-500"}`}>Monthly</span>
            <Switch checked={yearly} onCheckedChange={setYearly} />
            <div className="flex items-center gap-2">
              <span className={`text-sm ${yearly ? "font-semibold" : "text-neutral-500"}`}>Yearly</span>
              <Badge variant="secondary" className="bg-blue-600/10 text-blue-700 border border-blue-600/20">Save 2 months</Badge>
            </div>
          </div>
        </motion.div>
      </header>

      <main className="mx-auto max-w-6xl px-6 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {computedTiers.map((tier, i) => {
            const Icon = tier.icon as any;
            const isPopular = (tiers[i] as any).popular;
            const isEnterprise = tier.name === "Enterprise";

            return (
              // @ts-ignore
              <motion.div key={tier.name} custom={i} variants={cardVariants} initial="hidden" animate="visible">
                <Card className={`relative group overflow-hidden rounded-2xl border-neutral-200 shadow-sm transition-all duration-300 hover:shadow-xl ${isPopular ? "ring-2 ring-blue-600" : ""}`}>
                  <div className={`pointer-events-none absolute -inset-1 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-20 bg-gradient-to-tr ${accent}`} />

                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="p-2 rounded-xl bg-blue-600/10">
                          <Icon className="h-5 w-5" />
                        </span>
                        <CardTitle className="text-xl font-bold">{tier.name}</CardTitle>
                      </div>
                      {isPopular && (
                        <Badge className="bg-blue-600 text-white">Most popular</Badge>
                      )}
                    </div>
                    <CardDescription className="mt-2 text-neutral-600">{tier.blurb}</CardDescription>
                    <div className="mt-6 flex items-end gap-2">
                      <span className="text-4xl font-extrabold tracking-tight">{tier.price}</span>
                      {typeof tier.price === "string" && tier.price.includes("$") && (
                        <span className="mb-1 text-sm text-neutral-500">{yearly ? "year" : "month"}</span>
                      )}
                    </div>
                    <p className="text-xs text-neutral-500 mt-1">{tier.footNote}</p>
                  </CardHeader>

                  <CardContent className="pt-0">
                    <ul className="space-y-3">
                      {tier.features.map((f) => (
                        <li key={f} className="flex items-start gap-3">
                          <span className="mt-0.5 rounded-full p-1 bg-blue-600/10">
                            <Check className="h-3.5 w-3.5" />
                          </span>
                          <span className="text-sm text-neutral-700">{f}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>

                  <CardFooter className="mt-2">
                    <Button className={`w-full rounded-xl ${isEnterprise ? "bg-black hover:bg-black/90" : "bg-blue-600 hover:bg-blue-700"}`}>
                      {tier.cta}
                    </Button>
                  </CardFooter>
                </Card>
              </motion.div>
            );
          })}
        </div>

        <section className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { icon: Map, title: "Smart itineraries", text: "AI builds realistic day-by-day plans with time, transit, and vibes in mind." },
            { icon: Shield, title: "Privacy-first", text: "You control what’s synced. Enterprise-ready security by default." },
            { icon: Star, title: "Always up-to-date", text: "Live flight, weather, and event data keep plans fresh and flexible." },
          ].map((p, i) => (
            // @ts-ignore
            <motion.div key={p.title} custom={i} variants={cardVariants} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }}>
              <div className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm hover:shadow-md transition-all">
                <div className="flex items-center gap-3">
                  <span className="p-2 rounded-xl bg-blue-600/10">
                    <p.icon className="h-5 w-5" />
                  </span>
                  <h3 className="text-lg font-semibold">{p.title}</h3>
                </div>
                <p className="mt-3 text-sm text-neutral-600">{p.text}</p>
              </div>
            </motion.div>
          ))}
        </section>

        <section className="mt-20 max-w-3xl mx-auto">
          <h2 className="text-2xl font-bold text-center">Frequently asked questions</h2>
          <div className="mt-8 space-y-6">
            {[
              {
                q: "Can I switch plans later?",
                a: "Absolutely. You can upgrade, downgrade, or cancel at any time. Changes take effect at the next billing cycle.",
              },
              {
                q: "Do you offer discounts?",
                a: "Yes—annual plans include 2 months free. We also offer startup, education, and non-profit discounts on request.",
              },
              {
                q: "How does the AI planner work?",
                a: "Our AI blends your preferences with live data to generate realistic itineraries that factor in travel time, opening hours, and budget.",
              },
            ].map((item, i) => (
              <div key={i} className="rounded-2xl border border-neutral-200 p-5 bg-white shadow-sm">
                <p className="font-semibold">{item.q}</p>
                <p className="mt-2 text-sm text-neutral-600">{item.a}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-20 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white/80 px-3 py-1 text-xs text-neutral-600 shadow-sm">
            <span>Ready to plan your next adventure?</span>
          </div>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
            <Button className="rounded-xl bg-blue-600 hover:bg-blue-700">Create my itinerary</Button>
            <Button variant="outline" className="rounded-xl border-neutral-300">Talk to sales</Button>
          </div>
        </section>
      </main>

      <footer className="border-t border-neutral-200/70 bg-white">
        <div className="mx-auto max-w-6xl px-6 py-10 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="h-8 w-8 rounded-xl bg-gradient-to-br from-black via-blue-700 to-black" />
            <span className="font-semibold">VagaBond</span>
          </div>
          <p className="text-xs text-neutral-500">© {new Date().getFullYear()} VagaBond. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}