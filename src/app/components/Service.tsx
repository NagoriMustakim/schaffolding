import Image from "next/image";
import Link from "next/link";

export default function Service() {
    return (
        <div className="relative min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(120,119,198,0.1),transparent_50%)]"></div>
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_80%,rgba(34,197,94,0.1),transparent_50%)]"></div>

            {/* Floating Elements */}
            <div className="absolute top-20 right-20 w-32 h-32 bg-blue-500/10 rounded-full blur-3xl animate-pulse hidden lg:block"></div>
            <div className="absolute bottom-20 left-20 w-48 h-48 bg-emerald-500/10 rounded-full blur-3xl animate-pulse hidden lg:block"></div>

            {/* Content Container */}
            <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">

                {/* Desktop Layout */}
                <div className="hidden lg:grid lg:grid-cols-2 lg:gap-16 lg:items-stretch min-h-screen">

                    {/* Left Side - Image with Glass Effect */}
                    <div className="relative w-full h-full min-h-[400px] overflow-hidden rounded-2xl">
                        <Image
                            src="/images/servicestwo.jpeg"
                            alt="Workers on scaffolding construction site at sunset"
                            fill
                            className="object-cover w-full h-full transform group-hover:scale-105 transition-transform duration-700"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 to-transparent"></div>
                    </div>


                    {/* Right Side - Content */}
                    <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-8 xl:p-10 shadow-2xl flex flex-col justify-center">
                        {/* Badge */}
                        <div className="inline-flex items-center px-4 py-2 rounded-full bg-blue-500/20 border border-blue-400/30 backdrop-blur-sm mb-6">
                            <span className="text-blue-400 text-sm font-semibold tracking-wider uppercase">
                                Our Services
                            </span>
                        </div>

                        {/* Heading */}
                        <h2 className="text-3xl xl:text-4xl font-bold text-white mb-6 leading-tight">
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-300">
                                Scaffolding Material Rental Service
                            </span>
                        </h2>

                        {/* Description */}
                        <div className="text-gray-300 text-lg leading-relaxed mb-8 space-y-4">
                            <p>
                                At <span className="text-blue-400 font-semibold">Vm Enterprise Scaffolding</span>, we specialize in providing top-quality{' '}
                                <span className="text-white font-medium">scaffolding material on rental</span>{' '}
                                for all types of construction, maintenance, and industrial projects.
                            </p>
                            <p>
                                We provide a wide range of scaffolding equipment that is strong, easy to use, and fully safe for your projects.
                            </p>
                        </div>

                        {/* CTA Button */}
                        <Link
                            href="/gallery">
                            <button className="group inline-flex items-center px-8 py-4 bg-gradient-to-r from-blue-500 to-emerald-600 hover:from-blue-600 hover:to-emerald-700 text-white font-semibold rounded-full transition-all duration-300 transform hover:scale-105 hover:shadow-2xl">
                                VIEW MORE
                                <svg className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                                </svg>
                            </button>
                        </Link>
                    </div>
                </div>

                {/* Mobile Layout */}
                <div className="lg:hidden space-y-8">

                    {/* Image Section */}
                    <div className="relative group">
                        <div className="relative w-full h-[50vh] min-h-[400px] overflow-hidden rounded-2xl">
                            <Image
                                src="/images/service.jpg"
                                alt="Workers on scaffolding construction site at sunset"
                                fill
                                className="object-cover w-full h-full transform group-hover:scale-105 transition-transform duration-700"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 to-transparent"></div>
                        </div>
                    </div>

                    {/* Content Section */}
                    <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-6 sm:p-8 shadow-2xl">
                        {/* Badge */}
                        <div className="inline-flex items-center px-4 py-2 rounded-full bg-blue-500/20 border border-blue-400/30 backdrop-blur-sm mb-6">
                            <span className="text-blue-400 text-sm font-semibold tracking-wider uppercase">
                                Our Services
                            </span>
                        </div>

                        {/* Heading */}
                        <h2 className="text-2xl sm:text-3xl font-bold text-white mb-6 leading-tight">
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-300">
                                Scaffolding Material Rental Service
                            </span>
                        </h2>

                        {/* Description */}
                        <div className="text-gray-300 text-base sm:text-lg leading-relaxed mb-8 space-y-4">
                            <p>
                                At <span className="text-blue-400 font-semibold">Vm Enterprise Scaffolding</span>, we specialize in providing top-quality{' '}
                                <span className="text-white font-medium">scaffolding material on rental</span>{' '}
                                for all types of construction, maintenance, and industrial projects.
                            </p>
                            <p>
                                Our wide range of scaffolding equipment is designed to meet the highest safety standards
                                while ensuring ease of use and durability.
                            </p>
                        </div>

                        {/* CTA Button */}
                        <Link
                            href="/gallery">
                            <button className="group w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-blue-500 to-emerald-600 hover:from-blue-600 hover:to-emerald-700 text-white font-semibold rounded-full transition-all duration-300 transform hover:scale-105 hover:shadow-2xl">
                                VIEW MORE
                                <svg className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                                </svg>
                            </button>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};
