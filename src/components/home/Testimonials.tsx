"use client";

import { useRef, useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Quote, ChevronLeft, ChevronRight } from 'lucide-react';

if (typeof window !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
}

// UX Framework: B2B client testimonials emphasizing ROI, reliability, and technical support
const testimonials = [
    {
        quote: "Saudi Horizon's OEM-certified parts and technical expertise have reduced our fleet downtime by 40%. Their project managers understand the unique demands of heavy construction.",
        author: "Mohammed Al-Rashid",
        role: "Fleet Operations Director",
        company: "Al-Rashid Construction Group",
    },
    {
        quote: "Reliable supply chain partner for our mining operations. Expert technical support helped us specify compatible components for our mixed-brand fleet, saving weeks of research.",
        author: "Ahmed Hassan",
        role: "Equipment Maintenance Manager",
        company: "Gulf Mining Corporation",
    },
    {
        quote: "Competitive pricing on genuine parts with certification documentation for our audits. Their regional warehouse network delivers critical components within 24 hours.",
        author: "Khalid Ibrahim",
        role: "Procurement Lead",
        company: "Desert Infrastructure Ltd.",
    },
];

export function Testimonials() {
    const [isMounted, setIsMounted] = useState(false);
    const [activeIndex, setActiveIndex] = useState(0);
    const sectionRef = useRef<HTMLElement>(null);
    const quoteRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        setIsMounted(true);
    }, []);

    // GSAP ScrollTrigger entrance animation
    useEffect(() => {
        if (!isMounted) return;
        const section = sectionRef.current;
        if (!section) return;

        const ctx = gsap.context(() => {
            gsap.fromTo(
                quoteRef.current,
                { opacity: 0, y: 30 },
                {
                    opacity: 1,
                    y: 0,
                    duration: 0.8,
                    ease: 'power2.out',
                    scrollTrigger: {
                        trigger: quoteRef.current,
                        start: 'top 80%',
                        toggleActions: 'play none none reverse',
                    },
                }
            );
        }, section);

        return () => ctx.revert();
    }, [isMounted]);

    // GSAP testimonial transition animation
    const changeTestimonial = (newIndex: number) => {
        if (!quoteRef.current) return;

        gsap.to(quoteRef.current, {
            opacity: 0,
            y: -10,
            duration: 0.3,
            onComplete: () => {
                setActiveIndex(newIndex);
                gsap.to(quoteRef.current, {
                    opacity: 1,
                    y: 0,
                    duration: 0.3,
                });
            },
        });
    };

    const nextTestimonial = () => {
        const newIndex = (activeIndex + 1) % testimonials.length;
        changeTestimonial(newIndex);
    };

    const prevTestimonial = () => {
        const newIndex = activeIndex === 0 ? testimonials.length - 1 : activeIndex - 1;
        changeTestimonial(newIndex);
    };

    const currentTestimonial = testimonials[activeIndex];

    return (
        <section
            ref={sectionRef}
            id="testimonials"
            className="relative w-full bg-surface py-24 lg:py-32 overflow-hidden border-t border-white/5"
        >
            {/* Background decorations */}
            <div className="absolute top-10 left-10 w-64 h-64 bg-yellow/5 rounded-full blur-3xl" />
            <div className="absolute bottom-10 right-10 w-80 h-80 bg-yellow/5 rounded-full blur-3xl" />

            <div className="relative px-6 lg:px-24 max-w-4xl mx-auto">
                {/* Section Header - UX Framework: B2B proof of reliability */}
                <div className="text-center mb-12">
                    <p className="text-yellow text-sm font-semibold tracking-wider uppercase mb-2">
                        Client Results
                    </p>
                    <h2 className="font-heading font-bold text-3xl lg:text-4xl text-white">
                        Trusted by Regional Fleet Managers
                    </h2>
                </div>

                {/* Quote Icon */}
                <div className="flex justify-center mb-8">
                    <div className="w-16 h-16 bg-yellow/10 rounded-2xl flex items-center justify-center border border-yellow/20">
                        <Quote className="w-8 h-8 text-yellow" />
                    </div>
                </div>

                {/* Quote Content */}
                <div ref={quoteRef} className="text-center">
                    <blockquote className="font-heading text-2xl sm:text-3xl lg:text-4xl text-white leading-relaxed mb-8">
                        "{currentTestimonial.quote}"
                    </blockquote>

                    {/* Author */}
                    <div className="mb-10">
                        <p className="font-semibold text-yellow text-lg">
                            {currentTestimonial.author}
                        </p>
                        <p className="text-white/60">
                            {currentTestimonial.role}, {currentTestimonial.company}
                        </p>
                    </div>
                </div>

                {/* Navigation */}
                <div className="flex items-center justify-center gap-4">
                    <button
                        onClick={prevTestimonial}
                        className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-white/60 hover:text-yellow hover:border-yellow/50 transition-colors"
                        aria-label="Previous testimonial"
                    >
                        <ChevronLeft className="w-5 h-5" />
                    </button>

                    {/* Dots */}
                    <div className="flex gap-2">
                        {testimonials.map((_, index) => (
                            <button
                                key={index}
                                onClick={() => changeTestimonial(index)}
                                className={`w-2.5 h-2.5 rounded-full transition-all ${index === activeIndex
                                        ? 'bg-yellow w-8'
                                        : 'bg-white/10 hover:bg-white/30'
                                    }`}
                                aria-label={`Go to testimonial ${index + 1}`}
                            />
                        ))}
                    </div>

                    <button
                        onClick={nextTestimonial}
                        className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-white/60 hover:text-yellow hover:border-yellow/50 transition-colors"
                        aria-label="Next testimonial"
                    >
                        <ChevronRight className="w-5 h-5" />
                    </button>
                </div>
            </div>
        </section>
    );
}
