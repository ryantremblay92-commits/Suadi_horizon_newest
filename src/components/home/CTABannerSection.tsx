"use client";

import { useRef, useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MagneticButton, GlowButton } from '@/components/ui/magnetic-button';
import { MessageCircle, ArrowRight, Phone } from 'lucide-react';

if (typeof window !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
}

export function CTABannerSection() {
    const [isMounted, setIsMounted] = useState(false);
    const sectionRef = useRef<HTMLElement>(null);
    const contentRef = useRef<HTMLDivElement>(null);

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
                contentRef.current,
                { opacity: 0, y: 30 },
                {
                    opacity: 1,
                    y: 0,
                    duration: 0.8,
                    ease: 'power2.out',
                    scrollTrigger: {
                        trigger: contentRef.current,
                        start: 'top 85%',
                        toggleActions: 'play none none reverse',
                    },
                }
            );
        }, section);

        return () => ctx.revert();
    }, [isMounted]);

    return (
        <section
            ref={sectionRef}
            id="cta"
            className="relative w-full py-24 lg:py-32 overflow-hidden bg-primary"
        >
            {/* Yellow gradient background */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary to-accent" />

            {/* Subtle pattern overlay */}
            <div
                className="absolute inset-0 opacity-10"
                style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
                }}
            />

            <div ref={contentRef} className="relative px-6 lg:px-[6vw] text-center max-w-5xl mx-auto">
                {/* Badge */}
                <span className="inline-block text-[11px] sm:text-xs uppercase tracking-[0.15em] text-primary-foreground/70 font-semibold mb-5 bg-white/30 px-5 py-2 rounded-full border border-white/20">
                    Get Started Today
                </span>

                {/* Headline */}
                <h2 className="font-heading font-bold text-[2.5rem] sm:text-5xl lg:text-[3.5rem] text-primary-foreground mb-7 leading-[1.1] tracking-tight max-w-4xl mx-auto">
                    Start sourcing smarter today
                </h2>

                {/* Subheadline */}
                <p className="text-primary-foreground/80 text-[15px] sm:text-base lg:text-lg mb-10 max-w-2xl mx-auto leading-[1.7] font-light">
                    Get expert guidance and competitive wholesale pricing. Our team delivers fast quotes tailored to your equipment needs.
                </p>

                {/* Buttons */}
                <div className="flex flex-wrap justify-center items-center gap-4">
                    <GlowButton className="text-[15px] font-medium bg-background text-foreground hover:bg-surface border-transparent px-8 py-4">
                        Contact Sales
                        <ArrowRight className="w-4 h-4 ml-2" />
                    </GlowButton>
                    <button className="inline-flex items-center gap-2 px-8 py-4 bg-transparent text-primary-foreground border-2 border-primary-foreground/20 font-semibold text-[15px] rounded-xl hover:bg-black/10 hover:border-primary-foreground/40 transition-all">
                        <MessageCircle className="w-5 h-5" />
                        WhatsApp
                    </button>
                </div>

                {/* Phone number */}
                <p className="mt-10 text-primary-foreground/70 flex items-center justify-center gap-2 font-medium text-[14px] sm:text-[15px]">
                    <Phone className="w-4 h-4" />
                    Or call us: +966 XXX XXX XXXX
                </p>
            </div>
        </section>
    );
}
