import Link from "next/link";

export default function Hero() {
  return (
    <div className="relative min-h-screen">
      {/* Background Video */}
      <div className="absolute inset-0 w-full h-full">
        <video
          className="w-full h-full object-cover"
          autoPlay
          muted
          playsInline
          loop
        >
          <source src="/videos/construction.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      </div>

      {/* Hero Content - Positioned Higher */}
      <div className="absolute z-10 flex items-start justify-start min-h-screen px-4 sm:px-6 lg:px-8 pt-32 sm:pt-40 md:pt-48">
        <div className="max-w-4xl w-full px-8">
          {/* Company Since Tag */}
          <div className="inline-block bg-blue-500 text-white px-3 py-1 sm:px-4 sm:py-2 rounded-md text-xs sm:text-sm font-bold uppercase mb-4 sm:mb-6">
            Company Since 2018
          </div>

          {/* Main Heading */}
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-white leading-tight mb-4 sm:mb-6">
            Scaffolding Rental Service
          </h1>

          {/* Description Paragraph */}
          <p className="sm:text-2xl md:text-lg lg:text-xl text-white font-bold leading-relaxed mt-4 sm:mb-8 max-w-3xl">
            We offer premium scaffolding materials for rent, catering to construction, maintenance, and industrial projects. Committed to safety, reliability, and on-time delivery, our services are trusted by contractors and builders alike.
          </p>


          {/* Call to Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center sm:justify-start sm:py-4 mt-4">
            <a href="tel:+919913831984">
              <button className="bg-blue-500 hover:bg-blue-600 text-black px-5 py-3 rounded-md font-bold uppercase text-sm transition-colors duration-200 w-full sm:w-auto">
                Contact Us
              </button>
            </a>
            <Link href="/gallery">
              <button className="bg-transparent hover:bg-white text-blue-500 border-2 border-blue-500 px-5 py-3 rounded-md font-bold uppercase text-sm transition-colors duration-200 w-full sm:w-auto">
                Our Service
              </button>
            </Link>
          </div>
        </div>
      </div >
    </div >
  )
}