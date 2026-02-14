"use client";

import { useRef, useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Quote, ChevronLeft, ChevronRight } from 'lucide-react';

if (typeof window !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
}

const testimonials = [
    {
        quote: "Saudi Horizon has been our go-to supplier for heavy equipment parts. Their expertise and quick delivery have kept our fleet running smoothly for years.",
        author: "Mohammed Al-Rashid",
        role: "Fleet Manager",
        company: "Al-Rashid Construction",
    },
    {
        quote: "The quality of OEM parts and the technical support we receive is unmatched. They truly understand the heavy equipment industry.",
        author: "Ahmed Hassan",
        role: "Operations Director",
        company: "Gulf Mining Co.",
    },
    {
        quote: "Fast shipping, competitive prices, and genuine parts. What more could you ask for? Highly recommend their services.",
        author: "Khalid Ibrahim",
        role: "Procurement Lead",
        company: "Desert Infrastructure",
    },
];

export function TestimonialSection() {
    const [isMounted, setIsMounted] = useState(false);
    const [activeIndex, setActiveIndex] = useState(0);
    const sectionRef = useRef<HTMLElement>(null);
    const quoteRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        setIsMounted(true);
    }, []);

    // Simple fade entrance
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

    // Animate quote change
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
            <div className="absolute top-10 left-10 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
            <div className="absolute bottom-10 right-10 w-80 h-80 bg-primary/5 rounded-full blur-3xl" />

            <div className="relative w-full max-w-4xl mx-auto px-6">
                {/* Quote Icon */}
                <div className="flex justify-center mb-10">
                    <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center border border-primary/20">
                        <Quote className="w-8 h-8 text-primary" />
                    </div>
                </div>

                {/* Quote Content */}
                <div ref={quoteRef} className="text-center">
                    <blockquote className="font-heading font-medium text-[1.5rem] sm:text-[1.75rem] lg:text-[2rem] text-foreground leading-[1.5] mb-10 max-w-3xl mx-auto">
                        "{currentTestimonial.quote}"
                    </blockquote>

                    {/* Author */}
                    <div className="mb-12">
                        <p className="font-bold text-primary text-[1.125rem] mb-1">
                            {currentTestimonial.author}
                        </p>
                        <p className="text-muted-foreground text-[15px]">
                            {currentTestimonial.role}, {currentTestimonial.company}
                        </p>
                    </div>
                </div>

                {/* Navigation */}
                <div className="flex items-center justify-center gap-4">
                    <button
                        onClick={prevTestimonial}
                        className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/50 transition-colors"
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
                                    ? 'bg-primary w-8'
                                    : 'bg-white/10 hover:bg-white/30'
                                    }`}
                                aria-label={`Go to testimonial ${index + 1}`}
                            />
                        ))}
                    </div>

                    <button
                        onClick={nextTestimonial}
                        className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/50 transition-colors"
                        aria-label="Next testimonial"
                    >
                        <ChevronRight className="w-5 h-5" />
                    </button>
                </div>
            </div>
        </section>
    );
}
