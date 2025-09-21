import Image from 'next/image';

export default function Gallery() {
  // Image array
  const galleryImages = [
  { id: 1, src: "/images/g1.jpeg", alt: "Scaffolding pipes and rental materials at construction site in Mundra, Gujarat", category: "materials" },
  { id: 2, src: "/images/g2.jpeg", alt: "Blue cuplock scaffolding structure for building rental project in Mundra, Gujarat", category: "projects" },
  { id: 3, src: "/images/g3.jpeg", alt: "Industrial scaffolding rental setup at commercial construction site, Mundra, Gujarat", category: "projects" },
  { id: 4, src: "/images/g4.jpeg", alt: "Stacked scaffolding boards and shuttering planks for rent in Mundra, Gujarat", category: "materials" },
  { id: 5, src: "/images/g5.jpeg", alt: "Wooden scaffolding planks rental stock arranged in stacks, Mundra, Gujarat", category: "materials" },
  { id: 6, src: "/images/g6.jpeg", alt: "Scaffolding clamp and coupler rental equipment for construction, Mundra, Gujarat", category: "equipment" },
  { id: 7, src: "/images/g7.jpeg", alt: "Heavy duty scaffolding clamp rental for construction projects, Mundra, Gujarat", category: "equipment" },
  { id: 8, src: "/images/g8.jpeg", alt: "Scaffolding joint coupler rental for construction projects in Mundra, Gujarat", category: "equipment" },
  { id: 9, src: "/images/g9.jpeg", alt: "Multi-story building under construction with scaffolding rental service in Mundra, Gujarat", category: "projects" },
  { id: 10, src: "/images/g10.jpeg", alt: "Construction site scaffolding rental setup for residential project, Mundra, Gujarat", category: "projects" },
  { id: 11, src: "/images/g11.jpeg", alt: "Strong scaffolding rental frames and materials ready for use, Mundra, Gujarat", category: "materials" },
  { id: 12, src: "/images/g12.jpeg", alt: "Professional scaffolding installation and rental service, Mundra, Gujarat", category: "projects" },
  { id: 13, src: "/images/g13.jpeg", alt: "Industrial scaffolding rental structure for warehouse construction, Mundra, Gujarat", category: "projects" },
  { id: 14, src: "/images/g14.jpeg", alt: "Workers assembling scaffolding pipes for rental project, Mundra, Gujarat", category: "equipment" },
  { id: 15, src: "/images/g15.jpeg", alt: "Scaffolding tower rental for construction projects, Mundra, Gujarat", category: "projects" },
  { id: 16, src: "/images/g16.jpeg", alt: "Heavy scaffolding tower rental setup for multi-story project, Mundra, Gujarat", category: "projects" },
  { id: 17, src: "/images/g17.jpeg", alt: "Scaffolding tower rental service for residential construction, Mundra, Gujarat", category: "projects" }
]


  return (
    <div className="relative min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 overflow-hidden">
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
        
        {/* Header Section */}
        <div className="text-center mb-12 lg:mb-16">
          <div className="inline-flex items-center px-6 py-3 rounded-full bg-blue-500/20 border border-blue-400/30 backdrop-blur-sm mb-6">
            <span className="text-blue-400 text-sm font-semibold tracking-wider uppercase">
              Our Project Gallery
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-500">
              Showcasing Our Scaffolding Work
            </span>{' '}
            <span className="text-white">Across Mundra & Gujarat</span>
          </h2>
          <p className="text-gray-300 text-lg sm:text-xl max-w-4xl mx-auto leading-relaxed">
            Take a look at our recent projects where we have delivered{' '}
            <span className="text-blue-400 font-medium">scaffolding rental services in Mundra, Gujarat</span>{' '}
            for construction, industrial maintenance, and infrastructure works.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-6 sm:p-8 lg:p-10 shadow-2xl">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {galleryImages.map((image) => (
              <div
                key={image.id}
                className="group relative backdrop-blur-lg bg-white/10 border border-white/20 rounded-2xl overflow-hidden hover:bg-white/15 transition-all duration-500 cursor-pointer transform hover:scale-105 hover:shadow-2xl"
              >
                <div className="relative aspect-[4/3] overflow-hidden w-full h-100">
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                <div className="p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-white text-sm font-medium truncate">{image.alt}</span>
                    <span className="px-2 py-1 bg-blue-500/20 border border-blue-400/30 rounded-full text-blue-400 text-xs font-medium capitalize">
                      {image.category}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
