import Image from "next/image";

export default function ErectionWork() {
  // Image array
  const galleryImages = [
    {
      id: 1,
      src: "/images/e1.jpeg",
      alt: "Scaffolding pipes and materials at construction site",
    },
    {
      id: 2,
      src: "/images/e2.jpeg",
      alt: "Blue scaffolding structure for building construction",
    },
    {
      id: 3,
      src: "/images/e3.jpeg",
      alt: "Industrial scaffolding setup at construction site",
    },
    {
      id: 4,
      src: "/images/e4.jpeg",
      alt: "Stacked scaffolding boards and planks",
    },
    {
      id: 5,
      src: "/images/e5.jpeg",
      alt: "Wooden scaffolding planks organized in stacks",
    },
    {
      id: 6,
      src: "/images/e6.jpeg",
      alt: "Scaffolding clamp and coupling equipment",
    },
  ];

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 overflow-hidden">
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
        {/* Header Section */}
        <div className="text-center mb-12 lg:mb-16">
          <div className="inline-flex items-center px-6 py-3 rounded-full bg-blue-500/20 border border-blue-400/30 backdrop-blur-sm mb-6">
            <span className="text-blue-400 text-sm font-semibold tracking-wider uppercase">
              Our Scaffolding Erection work
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-500">
              Our Scaffolding Erection Work
            </span>{" "}
            <span className="text-white">in Mundra and Across Gujarat</span>
          </h2>
          <p className="text-gray-300 text-lg sm:text-xl max-w-4xl mx-auto leading-relaxed">
            Explore our recent{" "}
            <span className="text-blue-400 font-medium">
              scaffolding erection projects in Mundra, Gujarat
            </span>
            , where VM Enterprise has delivered safe, durable, and
            cost-effective scaffolding rental solutions. We proudly support
            construction companies, contractors, and industries with reliable
            scaffolding for industrial maintenance and large-scale
            infrastructure projects across Mundra and Gujarat.
          </p>
        </div>

        <div className="relative min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 overflow-hidden">
          {/* Background Pattern */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(120,119,198,0.1),transparent_50%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_80%,rgba(34,197,94,0.1),transparent_50%)]" />

          {/* Floating Elements */}
          <div className="absolute top-20 right-20 w-32 h-32 bg-blue-500/10 rounded-full blur-3xl animate-pulse hidden lg:block" />
          <div className="absolute bottom-20 left-20 w-48 h-48 bg-emerald-500/10 rounded-full blur-3xl animate-pulse hidden lg:block" />

          {/* Content Container */}
          <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
            {/* Desktop: two-column */}
            <div className="hidden lg:grid lg:grid-cols-2 lg:gap-16 lg:items-start">
              {/* Left Side - Image (sticky) */}
              <div className="sticky top-8">
                <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl p-6 shadow-2xl hover:bg-white/15 transition-all duration-500 group">
                  <div className="relative overflow-hidden rounded-2xl w-full h-80 xl:h-96 ">
                    <Image
                      src="/images/aboutuspage.jpeg"
                      fill
                      alt="Yellow construction crane and scaffolding against blue sky"
                      className="object-cover transform group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                </div>
              </div>

              {/* Right Side - Content (only the top paragraphs) */}
              <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-8 xl:p-10 shadow-2xl">
                {/* Badge */}
                <div className="inline-flex items-center px-4 py-2 rounded-full bg-blue-500/20 border border-blue-400/30 backdrop-blur-sm mb-6">
                  <span className="text-blue-400 text-sm font-semibold tracking-wider uppercase">
                    About Us
                  </span>
                </div>

                <p className="text-gray-300 text-lg leading-relaxed mb-8 space-y-4">
                  VM Enterprise, founded by Mr. Naran Gadhvi in Mundra, Gujarat,
                  began with a vision to create growth and new opportunities for
                  the local community. Through dedication and hard work, the
                  company has grown into a trusted scaffolding rental business,
                  supporting builders, contractors, and industries across Mundra
                  with safe, reliable, and cost-effective scaffolding solutions.
                </p>

                {/* Main Heading */}
                <h3 className="text-3xl xl:text-4xl font-bold text-white mb-6 leading-tight">
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-500">
                    7+ Years Of Expertise
                  </span>{" "}
                  <span className="text-white">
                    In Scaffolding Erection Work
                  </span>
                </h3>

                {/* First two paragraphs - STOP before the "At Shree Shakti..." paragraph */}
                <div className="text-gray-300 text-lg leading-relaxed mb-8 space-y-4">
                  <p>
                    VM Enterprise is a leading provider of{" "}
                    <span className="text-blue-400 font-semibold">
                      scaffolding erection work in Mundra, Gujarat
                    </span>
                    , known for delivering safe, durable, and cost-effective
                    solutions for construction, maintenance, and industrial
                    projects.
                  </p>

                  <p>
                    From the very beginning, VM Enterprise has been dedicated to
                    supporting builders, contractors, and industries in Mundra,
                    Gujarat, with high-quality scaffolding erection services
                    that comply with safety standards and meet all project
                    requirements.
                  </p>
                </div>

                {/* Small teaser for the glass block (optional) */}
                <p className="text-sm text-gray-400">
                  More about our values and mission below.
                </p>
              </div>
            </div>

            {/* New Full-width Glass Panel (starts from the "At Shree Shakti..." paragraph) */}
            <div className="mt-10">
              <div className="hidden sm:block">
                <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-6 sm:p-8 lg:p-10 shadow-2xl">
                  {/* The paragraph requested to start this glass panel */}
                  <p className="text-gray-300 text-base sm:text-lg leading-relaxed">
                    At VM Enterprise, we provide more than scaffolding erection
                    work — we build trust. Our clients choose us for honest
                    service, reliable support, and safe solutions. From Mundra
                    to Gandhidham, we’re proud to be the trusted choice for
                    scaffolding erection works.
                  </p>

                  {/* Vision & Mission moved here and displayed below the paragraph */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                    {/* Vision */}
                    <div className="flex items-start space-x-4 p-4 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all duration-300">
                      <div className="w-12 h-12 bg-blue-500/20 border border-blue-400/30 rounded-xl flex items-center justify-center flex-shrink-0 mt-1">
                        <svg
                          className="w-6 h-6 text-blue-400"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                          />
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                          />
                        </svg>
                      </div>
                      <div>
                        <h3 className="text-white text-xl font-bold mb-2">
                          Our Vision
                        </h3>
                        <p className="text-gray-300 leading-relaxed">
                          Our goal is to be the most trusted scaffolding
                          erection work provider in Mundra and across Gujarat,
                          offering safe, reliable, and affordable solutions for
                          every project.
                        </p>
                      </div>
                    </div>

                    {/* Mission */}
                    <div className="flex items-start space-x-4 p-4 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all duration-300">
                      <div className="w-12 h-12 bg-blue-500/20 border border-blue-400/30 rounded-xl flex items-center justify-center flex-shrink-0 mt-1">
                        <svg
                          className="w-6 h-6 text-blue-400"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"
                          />
                        </svg>
                      </div>
                      <div>
                        <h3 className="text-white text-xl font-bold mb-2">
                          Our Mission
                        </h3>
                        <p className="text-gray-300 leading-relaxed">
                          We aim to provide top-quality scaffolding erection
                          work materials with a strong focus on safety, on-time
                          delivery, and customer satisfaction, helping support
                          construction and industrial growth across Gujarat.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Mobile layout (keeps the same visual order: image -> content -> glass panel with At... + vision/mission) */}
            <div className="lg:hidden space-y-8 mt-8">
              {/* Image Section */}
              <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl p-4 shadow-2xl">
                <div className="relative overflow-hidden rounded-2xl w-full h-64 sm:h-80">
                  <Image
                    src="/images/aboutuspage.jpeg"
                    fill
                    alt="Yellow construction crane and scaffolding against blue sky"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/30 to-transparent" />
                </div>
              </div>

              {/* Content Section (top content paragraphs) */}
              <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-6 sm:p-8 shadow-2xl">
                {/* Badge */}
                <div className="inline-flex items-center px-4 py-2 rounded-full bg-blue-500/20 border border-blue-400/30 backdrop-blur-sm mb-6">
                  <span className="text-blue-400 text-sm font-semibold tracking-wider uppercase">
                    About Us
                  </span>
                </div>

                <p className="text-gray-300 text-lg leading-relaxed mb-8 space-y-4">
                  VM Enterprise was started by Mr. Naran Gadhvi with a simple
                  vision — to bring growth and new opportunities to his
                  hometown. With hard work and dedication, he built a trusted
                  business that today supports builders, contractors, and
                  industries with reliable scaffolding solutions.
                </p>

                <h2 className="text-2xl sm:text-3xl font-bold text-white mb-6 leading-tight">
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-500">
                    7+ Years Of Expertise
                  </span>{" "}
                  <span className="text-white">
                    In Scaffolding Erection works
                  </span>
                </h2>

                <div className="text-gray-300 text-base sm:text-lg leading-relaxed mb-8 space-y-4">
                  <p>
                    Vm Enterprise is a leading provider of{" "}
                    <span className="text-blue-400 font-semibold">
                      scaffolding erection works in Mundra, Gujarat
                    </span>
                    , known for delivering safe, durable, and cost-effective
                    solutions for construction, maintenance, and industrial
                    projects.
                  </p>

                  <p>
                    From the very beginning, VM Enterprise has been dedicated to
                    supporting builders, contractors, and industries in Mundra,
                    Gujarat, with high-quality scaffolding erection services
                    that comply with safety standards and meet all project
                    requirements.
                  </p>
                </div>
              </div>

              {/* The same new glass panel for mobile (At ... + Vision & Mission) */}
              <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-6 sm:p-8 shadow-2xl">
                <p className="text-gray-300 text-base leading-relaxed">
                  At VM Enterprise, we provide more than scaffolding erection
                  work — we build trust. Our clients choose us for honest
                  service, reliable support, and safe solutions. From Mundra to
                  Gandhidham, we’re proud to be the trusted choice for
                  scaffolding erection works.
                </p>

                <div className="space-y-4 mt-6">
                  <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                    <div className="flex items-center space-x-3 mb-3">
                      <div className="w-10 h-10 bg-blue-500/20 border border-blue-400/30 rounded-lg flex items-center justify-center">
                        <svg
                          className="w-5 h-5 text-blue-400"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                          />
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                          />
                        </svg>
                      </div>
                      <h3 className="text-white text-lg font-bold">
                        Our Vision
                      </h3>
                    </div>
                    <p className="text-gray-300 text-sm leading-relaxed">
                      Our goal is to be the most trusted scaffolding erection
                      work provider in Mundra and across Gujarat, offering safe,
                      reliable, and affordable solutions for every project.
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                    <div className="flex items-center space-x-3 mb-3">
                      <div className="w-10 h-10 bg-blue-500/20 border border-blue-400/30 rounded-lg flex items-center justify-center">
                        <svg
                          className="w-5 h-5 text-blue-400"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"
                          />
                        </svg>
                      </div>
                      <h3 className="text-white text-lg font-bold">
                        Our Mission
                      </h3>
                    </div>
                    <p className="text-gray-300 text-sm leading-relaxed">
                      We aim to provide top-quality scaffolding erection work
                      materials with a strong focus on safety, on-time delivery,
                      and customer satisfaction, helping support construction
                      and industrial growth across Gujarat.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-6 sm:p-8 lg:p-10 shadow-2xl">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {galleryImages.map((image) => (
              <div
                key={image.id}
                className="relative bg-white/10 border border-white/20 rounded-2xl overflow-hidden h-160"
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  className="object-cover"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
