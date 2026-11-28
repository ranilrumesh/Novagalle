import { Check } from "lucide-react";
import { Button } from "./ui/button";
import { openWhatsApp } from "../lib/links";

const PACKAGES = [
  {
    name: "Revitalize & Release: Deep Tissue",
    price1: "LKR 10,000",
    time1: "60 Mins",
    price2: "LKR 13,000",
    time2: "90 Mins",
    features: [
      "Foot, Calf & Thigh Muscle Relief",
      "Hip & Lower Back Tension Release",
      "Neck & Shoulder Relaxation",
      "Perfect for Travelers & Long Walking Days",
    ],
    highlight: false,
  },
  {
    name: "Surf Zen",
    price1: "LKR 8,000",
    time1: "60 Mins",
    price2: "LKR 10,000",
    time2: "90 Mins",
    features: [
      "Back, Neck & Shoulder Focus",
      "Muscle Recovery for Surfers",
      "Tension & Soreness Relief",
      "Post-Surf Relaxation",
    ],
    highlight: true,
  },
  {
    name: "The Lot",
    price1: "LKR 10,000",
    time1: "90 Mins",
    price2: "LKR 14,000",
    time2: "120 Mins",
    features: [
      "Fully Customized Full-Body Massage",
      "Upper & Lower Body Access",
      "Targeted Soreness & Pain Relief",
      "FDeep Relaxation & Healing",
    ],
    highlight: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-20 bg-white dark:bg-slate-950">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4 text-slate-800 dark:text-white">
            Transparent Pricing
          </h2>
          <p className="text-slate-600 dark:text-slate-400">
            Choose the perfect package for your wellness journey
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {PACKAGES.map((plan, index) => (
            <div
              key={index}
              className={`relative rounded-[24px] p-8 border transition-all duration-300 ${
                plan.highlight
                  ? "bg-emerald-600 text-white shadow-2xl scale-105 border-emerald-600"
                  : "bg-white dark:bg-slate-900 border-slate-100 dark:border-slate-800 text-slate-800 dark:text-white hover:shadow-xl"
              }`}
            >
              {plan.highlight && (
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-yellow-400 text-xs font-bold px-3 py-1 rounded-full text-slate-900 uppercase tracking-wide">
                  Most Popular
                </div>
              )}

              <div className="text-center mb-8">
                <h3
                  className={`text-xl font-bold mb-2 ${plan.highlight ? "text-emerald-100" : "text-slate-500"}`}
                >
                  {plan.name}
                </h3>
                <div className="flex items-center justify-center gap-1">
                  <span className="text-4xl font-bold">{plan.price1}</span>
                  <span
                    className={`text-sm ${plan.highlight ? "text-emerald-200" : "text-slate-400"}`}
                  >
                    {"/ "}
                    {plan.time1}
                  </span>
                </div>
                <div className="flex items-center justify-center gap-1">
                  <span className="text-4xl font-bold">{plan.price2}</span>
                  <span
                    className={`text-sm ${plan.highlight ? "text-emerald-200" : "text-slate-400"}`}
                  >
                    {"/ "}
                    {plan.time2}
                  </span>
                </div>
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center gap-3">
                    <div
                      className={`p-1 rounded-full ${plan.highlight ? "bg-emerald-500 text-white" : "bg-emerald-100 text-emerald-600"}`}
                    >
                      <Check className="w-3 h-3" />
                    </div>
                    <span
                      className={`text-sm ${plan.highlight ? "text-emerald-50" : "text-slate-600 dark:text-slate-400"}`}
                    >
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <Button
                onClick={() =>
                  openWhatsApp(
                    `Hello Novagalle Wellness, I would like to book the ${plan.name} package.`,
                  )
                }
                className={`w-full rounded-xl py-6 font-semibold ${
                  plan.highlight
                    ? "bg-white text-emerald-600 hover:bg-emerald-50"
                    : "bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white hover:bg-emerald-600 hover:text-white dark:hover:bg-emerald-600"
                }`}
              >
                Book Now
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
