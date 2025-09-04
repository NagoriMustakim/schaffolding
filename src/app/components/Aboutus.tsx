import Image from "next/image";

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
                src="/images/aboutconstruction.jpg"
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
              <span className="px-4 py-2 rounded-lg text-sm font-semibold uppercase tracking-wide text-green-400 bg-green-500/15 border border-green-400/30 backdrop-blur">
                About Us
              </span>
            </div>

            <h2 className="text-2xl lg:text-4xl xl:text-5xl font-bold text-white leading-tight">
              15 Years Of Expertise In Scaffolding Rental Services
            </h2>

            <p className="text-gray-300 text-lg leading-relaxed">
              Shree Shakti Scaffolding is a leading name in scaffolding rental services in
              Mundra, Gujarat, offering high-quality materials and efficient service for all
              your construction needs. With years of experience and a strong client base, we
              are known for our safety-first approach and timely execution.
            </p>

            <div className="relative p-6 rounded-lg border-l-4 border-green-500 bg-white/5">
              <div className="relative z-10">
                <h3 className="text-green-400 font-semibold text-lg mb-2">Our Mission</h3>
                <p className="text-gray-300 italic">
                  To provide efficient, safe, and cost-effective scaffolding rental solutions
                  to contractors, builders, and industrial clients across Gujarat.
                </p>
              </div>
              <div className="absolute top-2 right-4 text-white/20 text-8xl font-serif select-none">
                "
              </div>
            </div>

            <button className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white font-semibold py-3 px-8 rounded-lg transition-colors duration-300 uppercase tracking-wide">
              More About Us
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
