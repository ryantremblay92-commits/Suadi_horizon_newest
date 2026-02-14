"use client";

import { useRef, useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Button } from '@/components/ui/button';
import { MessageCircle, ArrowRight, Phone } from 'lucide-react';

if (typeof window !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
}

export function CTABanner() {
    const [isMounted, setIsMounted] = useState(false);
    const sectionRef = useRef<HTMLElement>(null);
    const contentRef = useRef<HTMLDivElement>(null);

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
            className="relative w-full py-24 lg:py-32 overflow-hidden bg-yellow"
        >
            {/* Yellow gradient background */}
            <div className="absolute inset-0 bg-gradient-to-br from-yellow via-yellow to-yellow/90" />

            {/* Subtle pattern overlay */}
            <div
                className="absolute inset-0 opacity-10"
                style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
                }}
            />

            <div ref={contentRef} className="relative px-6 lg:px-24 text-center">
                {/* Badge - UX Framework: Value-clear label */}
                <span className="inline-block text-xs uppercase tracking-[0.12em] text-navy/70 font-medium mb-4 bg-navy/10 px-4 py-1.5 rounded-full border border-navy/20">
                    Request Parts Quote
                </span>

                {/* Headline - UX Framework: Action-focused, B2B professional */}
                <h2 className="font-heading font-bold text-4xl sm:text-5xl lg:text-6xl text-navy mb-6 leading-tight max-w-3xl mx-auto">
                    Specify Your Equipment Parts Today
                </h2>

                {/* Subheadline - UX Framework: Clear value proposition */}
                <p className="text-navy/80 text-lg mb-10 max-w-xl mx-auto">
                    Expert technical consultation and competitive wholesale pricing. Receive detailed quotes with compatibility verification within 4 business hours.
                </p>

                {/* Buttons */}
                <div className="flex flex-wrap justify-center gap-4">
                    <Button
                        size="lg"
                        className="text-base bg-navy text-white hover:bg-navy/90 border-transparent"
                    >
                        Request Technical Quote
                        <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                    <Button
                        size="lg"
                        variant="outline"
                        className="border-2 border-navy/20 text-navy bg-transparent hover:bg-navy/10"
                    >
                        <MessageCircle className="w-5 h-5 mr-2" />
                        WhatsApp Support
                    </Button>
                </div>

                {/* Phone number - UX Framework: Alternative contact method */}
                <p className="mt-8 text-navy/70 flex items-center justify-center gap-2 font-medium">
                    <Phone className="w-4 h-4" />
                    Direct line: +966 57 019 6677
                </p>
            </div>
        </section>
    );
}
