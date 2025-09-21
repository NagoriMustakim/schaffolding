'use client'
import Image from "next/image";
import { useEffect, useState } from "react";

export default function Testimonials() {
    const testimonials = [
  {
    id: 1,
    text: "The best scaffolding rental service in Mundra, Gujarat — offering durable materials, fair pricing, and excellent customer support. VM Enterprise is always our first choice for construction projects.",
    name: "ITD Cementation India Limited",
    location: "Mundra, Gujarat"
  },
  {
    id: 2,
    text: "VM Enterprise provided exactly what we needed for our industrial scaffolding project in Mundra. High-quality equipment and professional service throughout the rental process.",
    name: "ANANT ENGINEERING SOLUTIONS",
    location: "Mundra, Gujarat"
  },
  {
    id: 3,
    text: "Outstanding scaffolding rental service! Their materials helped us complete our construction project in Gandhidham safely and on time. The team is highly professional and reliable.",
    name: "NK INFRATECH",
    location: "Gandhidham, Gujarat"
  },
  {
    id: 4,
    text: "One of the best scaffolding rental providers in Gujarat. VM Enterprise offers quality materials, competitive rental prices, and dependable customer support — we trust them for every project.",
    name: "JAY AMBEY ENERGY SOLUTIONS PRIVATE LIMITED",
    location: "Gujarat"
  },
  {
    id: 5,
    text: "Reliable, affordable, and professional — VM Enterprise is our go-to scaffolding rental company in Jamnagar. They always deliver quality scaffolding equipment on time.",
    name: "Sonu Infratech Limited",
    location: "Jamnagar, Gujarat"
  }
];


    const [currentIndex, setCurrentIndex] = useState(0);
    const [isAnimating, setIsAnimating] = useState(false);

    // Auto-slide functionality
    useEffect(() => {
        const interval = setInterval(() => {
            setIsAnimating(true);
            setTimeout(() => {
                setCurrentIndex((prevIndex) =>
                    prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1
                );
                setIsAnimating(false);
            }, 300);
        }, 4000);

        return () => clearInterval(interval);
    }, [testimonials.length]);

    const goToSlide = (index: number) => {
        if (index !== currentIndex && !isAnimating) {
            setIsAnimating(true);
            setTimeout(() => {
                setCurrentIndex(index);
                setIsAnimating(false);
            }, 300);
        }
    };

    return (
        <div className="relative min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 overflow-hidden">

            {/* Background Image */}
            <div className="absolute inset-0 z-0 w-full h-full">
                <Image
                    src="/images/testimonal.jpeg"
                    fill
                    alt="Construction site with cranes at sunset"
                    className="object-cover object-center"
                />
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 via-slate-800/80 to-slate-900/90"></div>
            </div>

            {/* Background Pattern */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(120,119,198,0.1),transparent_50%)]"></div>
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_80%,rgba(34,197,94,0.1),transparent_50%)]"></div>


            {/* Content Container */}
            <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">

                {/* Header Section */}
                <div className="text-center mb-8 lg:mb-10">
                    {/* Badge */}
                    <div className="inline-flex items-center px-6 py-3 rounded-full bg-blue-500/20 border border-blue-400/30 backdrop-blur-sm mb-6">
                        <span className="text-blue-400 text-sm font-semibold tracking-wider uppercase">
                            Testimonials
                        </span>
                    </div>

                    {/* Main Heading */}
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-white mb-6 leading-tight">
                        What Our{' '}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-500">
                            Clients Say
                        </span>
                    </h2>

                    {/* Subtitle */}
                    <p className="text-gray-300 text-lg sm:text-xl max-w-3xl mx-auto leading-relaxed">
                        Trusted by Builders, Contractors & Industries Across Mundra and Gujarat
                    </p>
                </div>

                {/* Testimonial Card */}
                <div className="max-w-4xl mx-auto">
                    <div className={`backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl p-8 sm:p-10 lg:p-6 shadow-2xl transition-all duration-500 ${isAnimating ? 'opacity-0 transform translate-x-8' : 'opacity-100 transform translate-x-0'
                        }`}>

                        {/* Quote Icon */}
                        <div className="flex justify-end">
                            <div className="w-8 h-8 bg-blue-500/20 border border-blue-400/30 rounded-xl flex items-center justify-center">
                                <svg className="w-4 h-4 text-blue-400" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h4v10h-10z" />
                                </svg>
                            </div>
                        </div>

                        {/* Testimonial Text */}
                        <blockquote className="text-gray-200 text-lg sm:text-xl lg:text-2xl leading-relaxed mb-8 font-light italic">
                            &quot;{testimonials[currentIndex].text}&quot;
                        </blockquote>

                        {/* Author Info */}
                        <div className="flex items-center justify-between">
                            <div>
                                <h4 className="text-white text-xl sm:text-2xl font-bold mb-1">
                                    {testimonials[currentIndex].name}
                                </h4>
                                <p className="text-gray-400 text-sm sm:text-base">
                                    {testimonials[currentIndex].location}
                                </p>
                            </div>

                            {/* Navigation Dots */}
                            <div className="flex space-x-3">
                                {testimonials.map((_, index) => (
                                    <button
                                        key={index}
                                        onClick={() => goToSlide(index)}
                                        className={`w-3 h-3 rounded-full transition-all duration-300 ${index === currentIndex
                                            ? 'bg-blue-400 w-8'
                                            : 'bg-white/30 hover:bg-white/50'
                                            }`}
                                        aria-label={`Go to testimonial ${index + 1}`}
                                    />
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Mobile Navigation */}
                <div className="flex justify-center mt-8 sm:hidden">
                    <div className="flex space-x-2">
                        {testimonials.map((_, index) => (
                            <button
                                key={index}
                                onClick={() => goToSlide(index)}
                                className={`w-4 h-4 rounded-full transition-all duration-300 ${index === currentIndex
                                    ? 'bg-blue-400 w-10'
                                    : 'bg-white/30 hover:bg-white/50'
                                    }`}
                                aria-label={`Go to testimonial ${index + 1}`}
                            />
                        ))}
                    </div>
                </div>

                {/* Statistics or Additional Info */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 mt-16 lg:mt-20">
                    {[
                        { number: "375+", label: "Projects Completed" },
                        { number: "75+", label: "Happy Clients" },
                        { number: "7+", label: "Years Experience" },
                        { number: "24/7", label: "Support Available" }
                    ].map((stat, index) => (
                        <div
                            key={index}
                            className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6 text-center hover:bg-white/10 transition-all duration-300"
                        >
                            <div className="text-2xl sm:text-3xl font-bold text-blue-400 mb-2">
                                {stat.number}
                            </div>
                            <div className="text-gray-300 text-sm sm:text-base">
                                {stat.label}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};
