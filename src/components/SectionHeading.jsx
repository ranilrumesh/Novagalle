import Reveal from "./Reveal";

export default function SectionHeading({ eyebrow, title, intro, light = false, align = "center" }) {
  const centered = align === "center";
  return (
    <Reveal className={`mb-12 max-w-2xl ${centered ? "mx-auto text-center" : ""}`}>
      {eyebrow && <span className={`eyebrow ${light ? "text-gold-300" : ""}`}>{eyebrow}</span>}
      <h2
        className={`mt-3 text-4xl font-semibold leading-tight md:text-5xl ${light ? "text-cream" : "text-forest-900"}`}
      >
        {title}
      </h2>
      <div className={`gold-rule my-5 ${centered ? "mx-auto" : ""}`} />
      {intro && <p className={`text-lg ${light ? "text-cream/75" : "text-ink/70"}`}>{intro}</p>}
    </Reveal>
  );
}
