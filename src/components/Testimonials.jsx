import { Quote, Star } from "lucide-react";

const TESTIMONIALS = [
  {
    name: "Sarah Jenkins",
    from: "UK",
    text: "The Shirodhara treatment was life-changing. I felt my stress melt away instantly. The therapists are true masters.",
    rating: 5,
  },
  {
    name: "Miyuki Tanaka",
    from: "Japan",
    text: "Beautiful location in Galle. The herbal steam bath left my skin feeling incredible. Highly recommend!",
    rating: 5,
  },
  {
    name: "Hans Muller",
    from: "Germany",
    text: "Authentic Ayurveda. Very professional and clean. Best massage I've had in Sri Lanka.",
    rating: 4,
  },
  {
    name: "David Smith",
    from: "Australia",
    text: "A hidden gem. The wellness package is great value for money. I spent the whole day here.",
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section className="py-20 bg-emerald-600 dark:bg-emerald-900 text-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Client Stories</h2>
          <p className="text-emerald-100">
            Hear from our happy guests from around the world
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {TESTIMONIALS.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white/10 backdrop-blur-md rounded-[24px] p-6 border border-white/20 hover:bg-white/20 transition-all"
            >
              <Quote className="h-8 w-8 text-emerald-300 mb-4 opacity-50" />
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, starIndex) => (
                  <Star
                    key={starIndex}
                    className={`w-4 h-4 ${starIndex < testimonial.rating ? "fill-yellow-400 text-yellow-400" : "text-emerald-800"}`}
                  />
                ))}
              </div>
              <p className="text-sm leading-relaxed mb-6 opacity-90 italic">
                {'"'}
                {testimonial.text}
                {'"'}
              </p>
              <div>
                <h4 className="font-bold">{testimonial.name}</h4>
                <span className="text-xs text-emerald-200">
                  {testimonial.from}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
