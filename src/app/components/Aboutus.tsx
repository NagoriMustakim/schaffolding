import Image from "next/image";
import Link from "next/link";

export default function AboutUs() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 py-16 px-4">
      {/* Radial glow overlays */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(120,119,198,0.12),transparent_55%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_80%,rgba(34,197,94,0.10),transparent_55%)]" />

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image Section */}
          <div>
            {/* NOTE: direct parent of <Image fill> must be relative and have height */}
            <div className="relative h-[400px] lg:h-[500px] rounded-2xl overflow-hidden shadow-lg border border-white/10">
              <Image
                src="/images/abouttwo.jpg"
                alt="Construction site with scaffolding"
                fill
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/30 to-transparent" />
            </div>
          </div>

          {/* Content Section */}
          <div className="space-y-6">
            <div className="inline-block">
              <Link
                href="/about"
                className="px-4 py-2 rounded-lg text-sm font-semibold uppercase tracking-wide text-blue-400 bg-blue-500/15 border border-blue-400/30 backdrop-blur"
              >
                About Us
              </Link>
            </div>

            <h2 className="text-2xl lg:text-4xl xl:text-5xl font-bold text-white leading-tight">
              7+ Years of Expertise in Scaffolding Rental Services in Mundra,
              Gujarat
            </h2>

            <p className="text-gray-300 text-lg leading-relaxed">
              VM Enterprise is a leading scaffolding rental company in Mundra,
              Gujarat, providing high-quality scaffolding materials and reliable
              rental services for construction, maintenance, and industrial
              projects. With years of expertise and a trusted customer base, we
              are recognized for our commitment to safety, timely delivery, and
              cost-effective scaffolding solutions tailored to local contractors
              and builders in Mundra.
            </p>

            <div className="relative p-6 rounded-lg border-l-4 border-blue-500 bg-white/5">
              <div className="relative z-10">
                <h3 className="text-blue-400 font-semibold text-lg mb-2">
                  Our Mission
                </h3>
                <p className="text-gray-300 italic">
                  Our mission is to provide safe, reliable, and budget-friendly
                  scaffolding rental services in Mundra and across Gujarat. We
                  strive to serve contractors, builders, and industrial clients
                  with top-quality scaffolding solutions, ensuring efficiency,
                  professionalism, and timely project completion.
                </p>
              </div>
              <div className="absolute top-2 right-4 text-white/20 text-8xl font-serif select-none">
                &quot;
              </div>
            </div>
            <Link href="/about">
              <button className="bg-gradient-to-r from-blue-500 to-emerald-600 hover:from-blue-600 hover:to-emerald-700 text-white font-semibold py-3 px-8 rounded-lg transition-colors duration-300 uppercase tracking-wide">
                More About Us
              </button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
