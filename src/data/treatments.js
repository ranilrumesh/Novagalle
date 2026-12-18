/**
 * Treatment menu, taken from the Nova Galle Wellness price lists (2026).
 * `options` holds one entry per duration; `minutes` is null where the flyer gives none.
 * `goals` and `pressure` drive the Treatment Finder.
 */

export const CATEGORIES = [
  { id: "massage", label: "Massages", blurb: "Full body & focused massages" },
  { id: "special", label: "Special Treatments", blurb: "Ayurveda, facial & beauty" },
  { id: "wax", label: "Hair Removal", blurb: "Waxing" },
];

export const TREATMENTS = [
  // ── Massages ────────────────────────────────────────────
  {
    id: "surf-zen",
    category: "massage",
    name: "Surf Zen",
    icon: "Waves",
    tagline: "For surfers of every level",
    signature: true,
    description:
      "Perfectly suited to surfers, whether you are a beginner or a pro. Surf Zen is crafted to ease the strain in your back, neck and shoulders after all that paddling and popping up. Whether you are discovering new sore spots or know exactly where it hurts, this massage targets those well-earned aches and helps restore balance.",
    focus: ["Back, neck & shoulders", "Post-surf muscle recovery", "Tension & soreness relief"],
    options: [
      { minutes: 60, price: 8000 },
      { minutes: 90, price: 10000 },
    ],
    goals: ["sport"],
    pressure: "medium",
  },
  {
    id: "the-lot",
    category: "massage",
    name: "The Lot",
    icon: "HandHeart",
    tagline: "A full-body treatment, tailored to you",
    signature: true,
    description:
      "A full-body experience tailored to your needs, The Lot is one of our favourite treatments to give. With an extended duration and attention to both your upper and lower body, we draw on our expertise to identify what your body needs and customise your treatment. Tell us where you feel sore, and enjoy a massage that is deeply relaxing and restorative.",
    focus: ["Fully customised full-body massage", "Upper & lower body", "Targeted pain relief"],
    options: [
      { minutes: 90, price: 10000 },
      { minutes: 120, price: 14000 },
    ],
    goals: ["tension", "relax", "sport", "sightseeing"],
    pressure: "medium",
  },
  {
    id: "deep-tissue",
    category: "massage",
    name: "Revitalize & Release: Deep Tissue",
    shortName: "Deep Tissue",
    icon: "Mountain",
    tagline: "Targeted attention for persistent tension",
    description:
      "Revitalize & Release is a more intense treatment using deep tissue techniques to work on tension held within the body. This therapeutic massage focuses on persistent knots and tight areas, from the calves and thighs to the hips, lower back, neck and shoulders.",
    focus: ["Foot, calf & thigh relief", "Hip & lower-back release", "Great after long walking days"],
    options: [
      { minutes: 60, price: 10000 },
      { minutes: 90, price: 13000 },
    ],
    goals: ["tension", "sport"],
    pressure: "firm",
  },
  {
    id: "ayurveda-bliss",
    category: "massage",
    name: "Ayurveda Bliss",
    icon: "Leaf",
    tagline: "Sri Lankan tradition meets tranquillity",
    signature: true,
    description:
      "Embark on a journey of tranquillity with Ayurveda Bliss, a calming treatment combining Sri Lankan Ayurvedic techniques with rejuvenating peppermint oil. The soothing touch of traditional practices is carefully brought together to encourage balance in body and mind. Let this gentle treatment guide you toward deep relaxation.",
    focus: ["Traditional Ayurvedic techniques", "Peppermint oil", "Balance for body & mind"],
    options: [
      { minutes: 60, price: 8000 },
      { minutes: 90, price: 10000 },
    ],
    goals: ["ayurveda", "relax"],
    pressure: "gentle",
  },
  {
    id: "relaxation",
    category: "massage",
    name: "Relaxation Massage",
    icon: "Flower2",
    tagline: "Slow down and let go",
    description:
      "Long, flowing strokes with light-to-medium pressure that calm the nervous system, ease everyday stress and leave you feeling light. The perfect introduction if you are new to massage.",
    focus: ["Full body", "Stress relief", "Better sleep"],
    options: [
      { minutes: 60, price: 8000 },
      { minutes: 90, price: 10000 },
    ],
    goals: ["relax"],
    pressure: "gentle",
  },
  {
    id: "sightseers-saneepa",
    category: "massage",
    name: "Sightseer's Saneepa",
    icon: "Compass",
    tagline: "For explorers after a day in Galle",
    description:
      "Made for travellers. After a day exploring the Fort, the beaches and the hills, this massage focuses on tired feet, legs and lower back, so you are ready for the next adventure. Saneepa means wellbeing in Sinhala.",
    focus: ["Feet, legs & lower back", "Travel fatigue", "Circulation boost"],
    options: [
      { minutes: 60, price: 8000 },
      { minutes: 90, price: 10000 },
    ],
    goals: ["sightseeing"],
    pressure: "medium",
  },
  {
    id: "foot-massage",
    category: "massage",
    name: "Foot Massage",
    icon: "Footprints",
    tagline: "Quick relief for tired feet",
    description:
      "A focused, pressure-point foot massage that relieves aching feet and heavy legs. Ideal when you are short on time.",
    focus: ["Feet & lower legs", "Pressure points"],
    options: [{ minutes: 30, price: 5000 }],
    goals: ["sightseeing", "relax"],
    pressure: "medium",
  },
  {
    id: "head-massage",
    category: "massage",
    name: "Head Massage",
    icon: "Brain",
    tagline: "Clear the mind",
    description:
      "A soothing head, scalp, neck and shoulder massage to release tension headaches and quieten a busy mind.",
    focus: ["Head, scalp & neck", "Headache & stress relief"],
    options: [{ minutes: 30, price: 5000 }],
    goals: ["relax", "tension"],
    pressure: "gentle",
  },
  {
    id: "body-scrub",
    category: "massage",
    name: "Body Scrub with Massage",
    icon: "Sparkles",
    tagline: "Polish, then unwind",
    description:
      "A natural exfoliating scrub to remove dead skin and sun-dried layers, followed by a nourishing oil massage. Your skin will feel soft and renewed.",
    focus: ["Exfoliation", "Nourishing oils", "Glowing skin"],
    options: [{ minutes: 60, price: 10000 }],
    goals: ["beauty", "relax"],
    pressure: "gentle",
  },
  {
    id: "hot-stone",
    category: "massage",
    name: "Hot Stone Massage",
    icon: "Flame",
    tagline: "Warmth that melts tension",
    description:
      "Smooth heated stones glide over and rest on key points of the body, letting warmth sink deep into the muscles for an especially relaxing release.",
    focus: ["Heated stones", "Deep muscle warmth", "Calming"],
    options: [
      { minutes: 60, price: 9000 },
      { minutes: 90, price: 12000 },
    ],
    goals: ["relax", "tension"],
    pressure: "medium",
  },
  {
    id: "aromatherapy",
    category: "massage",
    name: "Aromatherapy Oil Massage",
    icon: "Droplets",
    tagline: "Scent, oil and calm",
    description:
      "A gentle full-body massage with aromatic essential oils chosen to calm, uplift or restore. A sensory treatment for both body and mood.",
    focus: ["Essential oils", "Full body", "Mood & relaxation"],
    options: [
      { minutes: 60, price: 10000 },
      { minutes: 90, price: 15000 },
    ],
    goals: ["relax"],
    pressure: "gentle",
  },
  {
    id: "herbal-bundle",
    category: "massage",
    name: "Herbal Bundle Massage",
    icon: "Sprout",
    tagline: "Traditional warm herbal compress",
    description:
      "Warm cloth bundles filled with medicinal herbs are pressed and rolled over the body, a traditional Ayurvedic technique that soothes stiff joints and sore muscles.",
    focus: ["Warm herbal compress", "Joints & stiffness", "Traditional Ayurveda"],
    options: [
      { minutes: 60, price: 9000 },
      { minutes: 90, price: 12000 },
    ],
    goals: ["ayurveda", "tension"],
    pressure: "medium",
  },

  // ── Special treatments ─────────────────────────────────
  {
    id: "shirodhara",
    category: "special",
    name: "Shirodhara",
    icon: "Droplet",
    tagline: "The classic Ayurvedic ritual",
    signature: true,
    description:
      "A continuous, gentle stream of warm herbal oil is poured over the forehead. A deeply calming Ayurvedic therapy used to quieten the mind and support restful sleep.",
    options: [{ minutes: 45, price: 10000 }],
    goals: ["ayurveda", "relax"],
    pressure: "gentle",
  },
  {
    id: "herbal-steam",
    category: "special",
    name: "Herbal Steam Bath",
    icon: "Bath",
    tagline: "Detox with medicinal herbs",
    description:
      "A traditional steam session infused with medicinal leaves and roots to open the pores and relax the muscles. Perfect after any massage.",
    options: [{ minutes: 45, price: 8000 }],
    goals: ["ayurveda", "relax"],
    pressure: "gentle",
  },
  {
    id: "facial",
    category: "special",
    name: "Facial",
    icon: "Gem",
    tagline: "Natural glow",
    description: "A full facial treatment with cleansing, exfoliation, mask and massage using natural products.",
    options: [{ minutes: null, price: 10000 }],
    goals: ["beauty"],
  },
  {
    id: "cleanup",
    category: "special",
    name: "Cleanup",
    icon: "Sparkles",
    tagline: "Fresh, clear skin",
    description: "A quick facial cleanup to deep-cleanse and refresh sun-tired skin.",
    options: [{ minutes: null, price: 7000 }],
    goals: ["beauty"],
  },
  {
    id: "manicure",
    category: "special",
    name: "Manicure",
    icon: "Hand",
    tagline: "Hands & nails",
    description: "Shaping, cuticle care and a relaxing hand massage.",
    options: [{ minutes: null, price: 5000 }],
    goals: ["beauty"],
  },
  {
    id: "pedicure",
    category: "special",
    name: "Pedicure",
    icon: "Footprints",
    tagline: "Feet & nails",
    description: "Soak, scrub, nail care and a soothing foot massage, ideal after sandy days.",
    options: [{ minutes: null, price: 7000 }],
    goals: ["beauty"],
  },

  // ── Hair removal (wax) ─────────────────────────────────
  ...[
    ["wax-hand", "Hand", 5000],
    ["wax-underarms", "Under Arms", 3000],
    ["wax-back", "Back", 8000],
    ["wax-chest", "Chest", 5000],
    ["wax-bikini", "Bikini", 6000],
    ["wax-leg-full", "Leg Full", 8000],
    ["wax-leg-half", "Leg Half", 5000],
  ].map(([id, name, price]) => ({
    id,
    category: "wax",
    name,
    icon: "Feather",
    tagline: "Wax",
    options: [{ minutes: null, price }],
    goals: ["beauty"],
  })),
];

export const getTreatment = (id) => TREATMENTS.find((t) => t.id === id);

export const displayName = (t) => (t.category === "wax" ? `${t.name} Wax` : t.name);
