import Image from 'next/image';

export default function Footer() {
    return (
        <footer className="bg-gray-900 relative overflow-hidden bg-[radial-gradient(circle_at_30%_20%,rgba(120,119,198,0.1),transparent_50%)]">
            {/* Diagonal grid pattern overlay */}
            <div className="absolute inset-0 opacity-5">
                <div className="absolute inset-0"></div>
            </div>

            <div className="relative z-10 px-4 sm:px-6 lg:px-8 py-12">
                {/* Main Footer Content */}
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
                        
                        {/* Left Column - Company Information & Call to Action */}
                        <div className="space-y-6">
                            {/* Logo */}
                            <div className="flex items-center space-x-3">
                                <div className="relative w-16 h-10 sm:w-20 sm:h-12">
                                    <Image
                                        src="/vmenterpriselogo.svg"
                                        alt="Vmenterprise Logo"
                                        fill
                                        className="object-contain"
                                        priority
                                    />
                                </div>
                            </div>

                            {/* Headline */}
                            <h3 className="text-white text-xl md:text-2xl font-bold leading-tight">
                                Looking For A Scaffolding Rental Service In Mundra, Gujarat?
                            </h3>

                            {/* Sub-text */}
                            <p className="text-white text-sm md:text-base">
                                Let's Get in Touch. We're here to help.
                            </p>

                            {/* Call to Action Button */}
                            <button className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-md font-bold uppercase text-sm transition-colors duration-200">
                                Contact Us
                            </button>
                        </div>

                        {/* Middle Column - Contact Details */}
                        <div className="space-y-4">
                            <h4 className="text-green-500 font-bold uppercase text-lg">
                                Contact Us
                            </h4>
                            
                            <div className="space-y-3">
                                <div>
                                    <p className="text-white text-sm">Our Email</p>
                                    <p className="text-white font-medium">info@shreeshaktiscaffolding.in</p>
                                </div>
                                
                                <div>
                                    <p className="text-white text-sm">Our Phone</p>
                                    <p className="text-white font-medium">+91 9537822837</p>
                                </div>
                            </div>
                        </div>

                        {/* Right Column - Operating Hours & Address */}
                        <div className="space-y-4">
                            <div>
                                <p className="text-white text-sm">Mon-Sat:</p>
                                <p className="text-white font-medium">09:00am-7:00pm</p>
                            </div>
                            
                            <div>
                                <p className="text-white text-sm">Address:</p>
                                <p className="text-white font-medium text-sm leading-relaxed">
                                    Nr. Adani Power Ltd. Mundra Main Gate, NH 8A, Mundra, Kutch-Gujarat 370405
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Bottom Section - Copyright & Credit */}
                    <div className="border-t border-gray-700 pt-6">
                        <div className="flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
                            <div className="text-white text-sm">
                                © 2025 Shree Shakti Scaffolding. All rights reserved.
                            </div>
                            
                            <div className="text-white text-sm">
                                Built & Maintained by{' '}
                                <a 
                                    href="#" 
                                    className="text-green-500 hover:text-green-400 font-medium transition-colors duration-200"
                                >
                                    9 CROSS MEDIA
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}