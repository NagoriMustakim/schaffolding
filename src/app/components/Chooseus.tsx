import Image from "next/image";

export default function ChooseUs() {
  const features = [
    {
      icon: (
        <svg
          className="w-8 h-8 text-blue-400"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M13 10V3L4 14h7v7l9-11h-7z"
          />
        </svg>
      ),
      title: "Quality Materials",
      description:
        "We provide durable scaffolding pipes and components in Mundra, Gujarat, carefully maintained to meet strict safety standards and deliver dependable performance for construction, industrial, and maintenance projects.",
    },
    {
      icon: (
        <svg
          className="w-8 h-8 text-blue-400"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
          />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
          />
        </svg>
      ),
      title: "Experienced Team",
      description:
        "Our skilled professionals in Mundra bring years of experience, ensuring every scaffolding rental solution is safe, reliable, and tailored to meet the specific needs of your construction or industrial project.",
    },
    {
      icon: (
        <svg
          className="w-8 h-8 text-blue-400"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1"
          />
        </svg>
      ),
      title: "Cost-Effective Rentals",
      description:
        "Choose from flexible scaffolding rental plans in Mundra, Gujarat, designed to fit your budget while maintaining the highest standards of material quality, durability, and safety.",
    },
    {
      icon: (
        <svg
          className="w-8 h-8 text-blue-400"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
          />
        </svg>
      ),
      title: "Timely Delivery",
      description:
        "We ensure fast delivery of scaffolding materials across Mundra and Gujarat, helping your projects stay on time.",
    },
  ];
  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/chooseus.jpg"
          fill
          alt="Construction site with scaffolding and crane at sunset"
          className="w-full h-full object-cover object-center"
        />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/80 via-slate-800/60 to-transparent"></div>
      </div>

      {/* Content Container */}
      <div className="relative z-10 min-h-screen flex items-center">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content - Glass Morphism Card */}
            <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl p-8 sm:p-10 lg:p-12 shadow-2xl">
              {/* Badge */}
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-blue-500/20 border border-blue-400/30 backdrop-blur-sm mb-6">
                <span className="text-blue-400 text-sm font-semibold tracking-wider uppercase">
                  Why Choose Us
                </span>
              </div>

              {/* Main Heading */}
              <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-white mb-6 leading-tight">
                We Deliver Safe, Reliable &{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-100">
                  Affordable Scaffolding Rental in Mundra, Gujarat
                </span>{" "}
              </h1>

              {/* Description */}
              <p className="text-gray-200 text-lg sm:text-xl leading-relaxed mb-8">
                At VM Enterprise Scaffolding, we provide trusted scaffolding
                rental services in Mundra, Gujarat, focusing on safety, superior
                quality, and timely delivery for construction, industrial, and
                maintenance projects. Our scaffolding solutions are relied upon
                by contractors and builders across Mundra for cost-effective and
                dependable results.
              </p>

              {/* CTA Button */}
              <a href="tel:+919913831984">
                <button className="group inline-flex items-center px-8 py-4 bg-gradient-to-r from-blue-500 to-emerald-700 hover:from-blue-600 hover:to-emerald-700 text-white font-semibold rounded-full transition-all duration-300 transform hover:scale-105 hover:shadow-2xl">
                  Contact Now
                  <svg
                    className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13 7l5 5m0 0l-5 5m5-5H6"
                    />
                  </svg>
                </button>
              </a>
            </div>

            {/* Right Content - Features Grid */}
            <div className="grid sm:grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="group backdrop-blur-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 rounded-2xl p-6 transition-all duration-300 hover:transform hover:scale-105 hover:shadow-xl"
                >
                  {/* Icon Container */}
                  <div className="w-16 h-16 bg-blue-500/20 border border-blue-400/30 rounded-xl flex items-center justify-center mb-4 group-hover:bg-blue-500/30 transition-colors duration-300">
                    {feature.icon}
                  </div>

                  {/* Feature Title */}
                  <h3 className="text-blue-600 font-bold text-xl font-bold mb-3 group-hover:text-blue-400 transition-colors duration-300">
                    {feature.title}
                  </h3>

                  {/* Feature Description */}
                  <p className="text-gray-300 font-bold leading-relaxed text-sm">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Floating Elements for Visual Enhancement */}
      <div className="absolute top-20 right-20 w-32 h-32 bg-blue-500/10 rounded-full blur-3xl animate-pulse hidden lg:block"></div>
      <div className="absolute bottom-20 left-20 w-48 h-48 bg-emerald-500/10 rounded-full blur-3xl animate-pulse hidden lg:block"></div>
    </div>
  );
}
