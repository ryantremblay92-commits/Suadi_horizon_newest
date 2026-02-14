"use client";

import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Button } from '@/components/ui/button';
import { MagneticButton, GlowButton } from '@/components/ui/magnetic-button';
import { Download, Star, Package, Clock, ArrowRight } from 'lucide-react';

// Only register on client
if (typeof window !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
}

export function HeroSection() {
    const [isMounted, setIsMounted] = useState(false);
    const sectionRef = useRef<HTMLElement>(null);
    const bgRef = useRef<HTMLDivElement>(null);
    const contentRef = useRef<HTMLDivElement>(null);
    const cardRef = useRef<HTMLDivElement>(null);
    const statsRef = useRef<HTMLDivElement>(null);
    const labelRef = useRef<HTMLSpanElement>(null);
    const headlineRef = useRef<HTMLHeadingElement>(null);
    const subRef = useRef<HTMLParagraphElement>(null);
    const ctaRef = useRef<HTMLDivElement>(null);

    // Set mounted after hydration
    useEffect(() => {
        setIsMounted(true);
    }, []);

    // Auto-play entrance animation on load
    useEffect(() => {
        if (!isMounted) return;

        const ctx = gsap.context(() => {
            // Configure GSAP for optimal performance
            gsap.config({
                force3D: true,
                nullTargetWarn: false,
            });

            const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

            // Background
            tl.fromTo(
                bgRef.current,
                { scale: 1.08, opacity: 0 },
                { scale: 1, opacity: 1, duration: 1.2 },
                0
            );

            // Label
            tl.fromTo(
                labelRef.current,
                { y: -12, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.6 },
                0.15
            );

            // Headline (word by word)
            if (headlineRef.current) {
                const words = headlineRef.current.querySelectorAll('.word');
                tl.fromTo(
                    words,
                    { y: 40, opacity: 0 },
                    { y: 0, opacity: 1, duration: 0.6, stagger: 0.04 },
                    0.25
                );
            }

            // Subheadline
            tl.fromTo(
                subRef.current,
                { y: 18, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.6 },
                0.45
            );

            // CTA row
            tl.fromTo(
                ctaRef.current,
                { y: 18, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.6 },
                0.55
            );

            // Quick Order card
            tl.fromTo(
                cardRef.current,
                { x: '10vw', opacity: 0 },
                { x: 0, opacity: 1, duration: 0.8, ease: 'power3.out' },
                0.65
            );

            // Bottom stats
            if (statsRef.current) {
                const items = statsRef.current.querySelectorAll('.stat-item');
                tl.fromTo(
                    items,
                    { y: 24, opacity: 0 },
                    { y: 0, opacity: 1, duration: 0.5, stagger: 0.08 },
                    0.8
                );
            }
        }, sectionRef);

        return () => ctx.revert();
    }, [isMounted]);

    return (
        <section
            ref={sectionRef}
            className="relative w-full min-h-screen flex items-center justify-start overflow-hidden bg-navy gpu-accelerated pb-20 sm:pb-24"
        >
            {/* Background Image */}
            <div
                ref={bgRef}
                className="absolute inset-0 will-change-transform"
            >
                <img
                    src="/images/hero_bg.jpg"
                    alt="Heavy equipment"
                    className="w-full h-full object-cover"
                />
                <div
                    className="absolute inset-0"
                    style={{
                        background:
                            'linear-gradient(90deg, rgba(11,15,23,0.85) 0%, rgba(11,15,23,0.50) 55%, rgba(11,15,23,0.25) 100%)',
                    }}
                />
            </div>

            {/* Content */}
            <div className="relative z-10 w-full h-full flex flex-col justify-center px-6 lg:px-[6vw]">
                <div ref={contentRef} className="max-w-3xl will-change-transform">
                    {/* Micro Label */}
                    <span
                        ref={labelRef}
                        className="inline-block text-[11px] sm:text-xs uppercase tracking-[0.15em] text-yellow font-semibold mb-5"
                    >
                        OEM Certified Heavy Equipment Parts
                    </span>

                    {/* Headline */}
                    <h1
                        ref={headlineRef}
                        className="font-heading font-bold text-[2.75rem] sm:text-5xl lg:text-[4rem] xl:text-[5rem] text-white mb-7 leading-[1.15] tracking-tight"
                    >
                        <span className="word inline-block">Precision</span>{' '}
                        <span className="word inline-block">parts.</span>
                        <br />
                        <span className="word inline-block">Built</span>{' '}
                        <span className="word inline-block">to</span>{' '}
                        <span className="word inline-block">perform.</span>
                    </h1>

                    {/* Subheadline */}
                    <p
                        ref={subRef}
                        className="text-[15px] sm:text-base lg:text-lg text-white/75 max-w-[580px] mb-10 leading-[1.7] font-light"
                    >
                        OEM and aftermarket components for excavators, loaders, and power systems.
                        Fast regional shipping across the Middle East with expert technical support.
                    </p>

                    {/* CTA Row */}
                    <div ref={ctaRef} className="flex flex-wrap gap-4">
                        <GlowButton className="text-[15px] font-medium">
                            Get your quote
                            <ArrowRight className="w-4 h-4" />
                        </GlowButton>
                        <MagneticButton
                            variant="outline"
                            className="border-white/30 text-white hover:bg-white/10 px-6 py-3 h-auto text-[15px] font-medium"
                        >
                            <Download className="w-4 h-4" />
                            Parts catalog
                        </MagneticButton>
                    </div>
                </div>

                {/* Quick Order Card */}
                <div
                    ref={cardRef}
                    className="hidden lg:block absolute right-[6vw] top-[28vh] w-[28vw] min-w-[300px] max-w-[420px] glass-card rounded-2xl p-6 will-change-transform shadow-industrial"
                >
                    <div className="flex items-center gap-3 mb-4">
                        <div className="w-10 h-10 bg-yellow/10 rounded-xl flex items-center justify-center border border-yellow/20">
                            <Package className="w-5 h-5 text-yellow" />
                        </div>
                        <div>
                            <h3 className="font-heading font-semibold text-foreground">
                                Fast-Track Order
                            </h3>
                            <p className="text-xs text-muted-foreground">
                                Submit your part number—get availability confirmed in hours, not days.
                            </p>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3 mb-4">
                        <div className="bg-surface rounded-xl p-3 text-center border border-white/5 hover:border-yellow/20 transition-colors">
                            <div className="text-2xl font-heading font-bold text-yellow">
                                500+
                            </div>
                            <div className="text-xs text-muted-foreground">In Stock</div>
                        </div>
                        <div className="bg-surface rounded-xl p-3 text-center border border-white/5 hover:border-yellow/20 transition-colors">
                            <div className="text-2xl font-heading font-bold text-yellow">
                                5+
                            </div>
                            <div className="text-xs text-muted-foreground">Brands</div>
                        </div>
                        <div className="bg-surface rounded-xl p-3 text-center border border-white/5 hover:border-yellow/20 transition-colors">
                            <div className="text-2xl font-heading font-bold text-yellow">
                                50+
                            </div>
                            <div className="text-xs text-muted-foreground">Orders Today</div>
                        </div>
                        <div className="bg-surface rounded-xl p-3 text-center border border-white/5 hover:border-yellow/20 transition-colors">
                            <div className="flex items-center justify-center gap-1 text-2xl font-heading font-bold text-yellow">
                                4.9 <Star className="w-4 h-4 fill-yellow" />
                            </div>
                            <div className="text-xs text-muted-foreground">Rating</div>
                        </div>
                    </div>
                </div>

                {/* Bottom Stats - Fixed positioning to avoid overlap */}
                <div
                    ref={statsRef}
                    className="absolute bottom-[6vh] left-6 lg:left-[6vw] right-6 lg:right-auto flex flex-wrap gap-6 sm:gap-8 lg:gap-10 items-center"
                >
                    <div className="stat-item">
                        <div className="flex items-center gap-2 mb-1">
                            <Clock className="w-4 h-4 text-yellow" />
                            <span className="text-[1.75rem] sm:text-3xl lg:text-[2.25rem] font-heading font-bold text-white tracking-tight">
                                15+
                            </span>
                        </div>
                        <span className="text-[11px] sm:text-xs text-white/65 font-medium tracking-wide">YEARS EXPERIENCE</span>
                    </div>
                    <div className="stat-item">
                        <div className="text-[1.75rem] sm:text-3xl lg:text-[2.25rem] font-heading font-bold text-white mb-1 tracking-tight">
                            1000+
                        </div>
                        <span className="text-[11px] sm:text-xs text-white/65 font-medium tracking-wide">HAPPY CUSTOMERS</span>
                    </div>
                    <div className="stat-item">
                        <div className="text-[1.75rem] sm:text-3xl lg:text-[2.25rem] font-heading font-bold text-white mb-1 tracking-tight">
                            720+
                        </div>
                        <span className="text-[11px] sm:text-xs text-white/65 font-medium tracking-wide">PARTS AVAILABLE</span>
                    </div>
                </div>
            </div>
        </section>
    );
}
