export default function Hero(){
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
            <div className="inline-block bg-green-500 text-white px-3 py-1 sm:px-4 sm:py-2 rounded-md text-xs sm:text-sm font-bold uppercase mb-4 sm:mb-6">
              Company Since 2010
            </div>
  
            {/* Main Heading */}
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-white leading-tight mb-4 sm:mb-6">
              Scaffolding Rental Service
            </h1>
  
            {/* Description Paragraph */}
            <p className="text-sm sm:text-base md:text-lg lg:text-xl text-white leading-relaxed mb-6 sm:mb-8 max-w-3xl">
              We offer premium scaffolding materials for rent, catering to construction, maintenance, and industrial projects. Committed to safety, reliability, and on-time delivery, our services are trusted by contractors and builders alike.
            </p>
  
  
            {/* Call to Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
              <button className="bg-green-500 hover:bg-green-600 text-white px-4 py-3 sm:px-6 sm:py-4 lg:px-8 lg:py-4 rounded-md font-bold uppercase text-xs sm:text-sm transition-colors duration-200 flex items-center justify-center">
                <span className="w-5 h-5 sm:w-6 sm:h-6 bg-white bg-opacity-20 rounded-full flex items-center justify-center mr-2 sm:mr-3">
                  <span className="text-white text-xs sm:text-sm font-bold">N</span>
                </span>
                Contact Us
              </button>
              <button className="bg-white hover:bg-gray-100 text-green-500 border-2 border-green-500 px-4 py-3 sm:px-6 sm:py-4 lg:px-8 lg:py-4 rounded-md font-bold uppercase text-xs sm:text-sm transition-colors duration-200">
                Our Service
              </button>
            </div>
          </div>
        </div>
      </div>
    )
}