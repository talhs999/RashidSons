import Link from "next/link";
import { ArrowRight, Compass, Ruler } from "lucide-react";

const guides = [
  {
    title: "Selecting the Right Tyre",
    description:
      "Match tread patterns, vehicle types, and Pakistani road and weather conditions to pick the safest tyres for your car, SUV, or commercial fleet.",
    href: "/tires-101/selecting-the-right-tire",
    icon: Compass,
  },
  {
    title: "Tyre Sizing Information",
    description:
      "Learn how to read tyre sidewall numbers and letters — width, aspect ratio, rim diameter, load index, and speed rating explained clearly.",
    href: "/tires-101/sizing-information",
    icon: Ruler,
  },
];

export default function Tires101Page() {
  return (
    <div className="bg-cream min-h-screen pt-24 pb-20">
      <section className="bg-brand-black text-white py-20 px-4 border-b-8 border-brand-yellow">
        <div className="max-w-[1200px] mx-auto text-center">
          <p className="text-xs text-brand-yellow uppercase tracking-[0.2em] font-bold mb-4">
            J. Rashid &amp; Sons Knowledge Center
          </p>
          <h1 className="text-4xl lg:text-6xl font-heading font-extrabold uppercase tracking-tight mb-6">
            Tires 101 Guide
          </h1>
          <p className="text-white/70 text-lg max-w-2xl mx-auto">
            Everything Pakistani drivers need to know about choosing the right
            tyres, reading sidewall markings, and maximizing safety and mileage.
          </p>
        </div>
      </section>

      <section className="max-w-[1200px] mx-auto px-4 py-16 grid md:grid-cols-2 gap-8">
        {guides.map((guide) => {
          const Icon = guide.icon;
          return (
            <Link
              key={guide.href}
              href={guide.href}
              className="group bg-white p-8 rounded-2xl border border-brand-black/10 hover:border-brand-yellow hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="w-12 h-12 rounded-xl bg-brand-black text-brand-yellow flex items-center justify-center mb-6">
                  <Icon size={24} />
                </div>
                <h2 className="text-2xl font-heading font-bold text-brand-black uppercase mb-3 group-hover:text-brand-yellow-dark transition-colors">
                  {guide.title}
                </h2>
                <p className="text-brand-gray leading-relaxed mb-6">
                  {guide.description}
                </p>
              </div>
              <span className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-brand-black">
                Read Guide <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>
          );
        })}
      </section>
    </div>
  );
}
