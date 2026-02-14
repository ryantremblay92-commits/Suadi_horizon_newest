"use client";

import { useRef, useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Shield, Truck, Award, Clock, Wrench, Headphones } from 'lucide-react';

if (typeof window !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
}

const features = [
    {
        icon: Shield,
        title: 'OEM-Certified Parts',
        description: 'Genuine components from authorized distributors with full certification',
    },
    {
        icon: Truck,
        title: 'Regional Distribution',
        description: 'Express delivery network across the Middle East with tracking',
    },
    {
        icon: Award,
        title: '15+ Years Expertise',
        description: 'Industry-leading experience in heavy equipment supply chain',
    },
    {
        icon: Clock,
        title: '24/7 Technical Support',
        description: 'Round-the-clock assistance for urgent part identification',
    },
    {
        icon: Wrench,
        title: 'Specification Guidance',
        description: 'Expert technical consultation for compatibility verification',
    },
    {
        icon: Headphones,
        title: 'Account Management',
        description: 'Dedicated support for bulk orders and fleet maintenance',
    },
];

export function WhyChoose() {
    const [isMounted, setIsMounted] = useState(false);
    const sectionRef = useRef<HTMLElement>(null);
    const imageRef = useRef<HTMLDivElement>(null);
    const contentRef = useRef<HTMLDivElement>(null);
    const cardsRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        setIsMounted(true);
    }, []);

    // GSAP ScrollTrigger animations
    useEffect(() => {
        if (!isMounted) return;
        const section = sectionRef.current;
        if (!section) return;

        const ctx = gsap.context(() => {
            // Image fade in
            gsap.fromTo(
                imageRef.current,
                { opacity: 0, scale: 1.05 },
                {
                    opacity: 1,
                    scale: 1,
                    duration: 0.8,
                    ease: 'power2.out',
                    scrollTrigger: {
                        trigger: imageRef.current,
                        start: 'top 80%',
                        toggleActions: 'play none none reverse',
                    },
                }
            );

            // Content fade in
            gsap.fromTo(
                contentRef.current,
                { opacity: 0, y: 30 },
                {
                    opacity: 1,
                    y: 0,
                    duration: 0.8,
                    ease: 'power2.out',
                    scrollTrigger: {
                        trigger: contentRef.current,
                        start: 'top 80%',
                        toggleActions: 'play none none reverse',
                    },
                }
            );

            // Cards staggered fade in
            if (cardsRef.current) {
                const cards = cardsRef.current.querySelectorAll('.feature-card');
                gsap.fromTo(
                    cards,
                    { opacity: 0, y: 20 },
                    {
                        opacity: 1,
                        y: 0,
                        duration: 0.5,
                        stagger: 0.08,
                        ease: 'power2.out',
                        scrollTrigger: {
                            trigger: cardsRef.current,
                            start: 'top 75%',
                            toggleActions: 'play none none reverse',
                        },
                    }
                );
            }
        }, section);

        return () => ctx.revert();
    }, [isMounted]);

    return (
        <section
            ref={sectionRef}
            id="why-choose"
            className="relative w-full bg-navy py-24 lg:py-32 overflow-hidden border-t border-white/5"
        >
            {/* Background accent */}
            <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-yellow/5 to-transparent" />

            <div className="relative px-6 lg:px-24">
                {/* Grid Layout: Image | Content */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

                    {/* Left: Image with Editorial Stacking */}
                    <div className="relative">
                        {/* Technical Grid Pattern behind */}
                        <div
                            className="absolute -top-10 -left-10 w-full h-full border border-white/5 rounded-3xl z-0"
                            style={{
                                backgroundImage: `linear-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.03) 1px, transparent 1px)`,
                                backgroundSize: '40px 40px'
                            }}
                        />

                        <div
                            ref={imageRef}
                            className="relative aspect-[4/3] lg:aspect-square rounded-2xl overflow-hidden shadow-2xl z-10 border border-white/5"
                        >
                            {/* Placeholder - will be replaced with actual image */}
                            <div className="w-full h-full bg-surface flex items-center justify-center">
                                <Award className="w-24 h-24 text-yellow/20" />
                            </div>
                            {/* Overlay gradient */}
                            <div className="absolute inset-0 bg-gradient-to-tr from-navy/80 to-transparent" />

                            {/* Editorial Floating Card */}
                            <div className="absolute bottom-8 left-8 bg-surface/80 backdrop-blur-xl border-l-4 border-yellow p-6 shadow-xl max-w-[240px]">
                                <div className="flex flex-col gap-2">
                                    <div className="w-10 h-10 bg-yellow flex items-center justify-center">
                                        <Award className="w-6 h-6 text-navy" />
                                    </div>
                                    <div>
                                        <p className="text-white font-bold text-2xl leading-none">1000+</p>
                                        <p className="text-white/60 text-xs uppercase tracking-wider mt-1">Satisfied Clients</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right: Content - UX Framework Applied */}
                    <div ref={contentRef}>
                        <div className="flex items-center gap-3 mb-4">
                            <div className="w-12 h-1 bg-yellow" />
                            <span className="text-yellow font-bold tracking-[0.2em] text-sm uppercase">Precision Supply Chain</span>
                        </div>

                        <h2 className="font-heading font-black text-4xl lg:text-6xl text-white mb-6 leading-[1.15] uppercase tracking-tight">
                            Engineered for<br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-white/50">Maximum Uptime</span>
                        </h2>

                        <div className="w-24 h-1 bg-yellow mb-6" />

                        <p className="text-white/60 text-lg mb-10 max-w-lg font-light leading-relaxed border-l-2 border-white/5 pl-6">
                            OEM-certified components with expert technical support—ensuring your fleet
                            operates at peak performance while minimizing costly downtime.
                        </p>

                        {/* Feature Cards Grid */}
                        <div
                            ref={cardsRef}
                            className="grid grid-cols-1 sm:grid-cols-2 gap-4"
                        >
                            {features.map((feature, index) => {
                                const Icon = feature.icon;
                                return (
                                    <div
                                        key={index}
                                        className="feature-card group p-4 rounded-xl bg-surface border border-white/5 hover:border-yellow/30 hover:bg-white/5 transition-all duration-300"
                                    >
                                        <div className="flex items-start gap-4">
                                            <div className="w-10 h-10 bg-yellow/10 rounded-lg flex items-center justify-center shrink-0 group-hover:bg-yellow/20 transition-colors">
                                                <Icon className="w-5 h-5 text-yellow" />
                                            </div>
                                            <div>
                                                <h3 className="font-semibold text-white mb-1 group-hover:text-yellow transition-colors">
                                                    {feature.title}
                                                </h3>
                                                <p className="text-sm text-white/60">
                                                    {feature.description}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
