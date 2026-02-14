"use client";

import { useRef, useEffect, useState } from 'react';
import { gsap } from 'gsap';

const brands = [
    'CATERPILLAR',
    'JCB',
    'PERKINS',
    'CUMMINS',
    'KOBELCO',
    'VOLVO',
    'KOMATSU',
    'HITACHI',
];

// Duplicate for seamless loop
const brandsRow1 = [...brands, ...brands];
const brandsRow2 = [...brands.reverse(), ...brands];

export function BrandMarquee() {
    const [isMounted, setIsMounted] = useState(false);
    const sectionRef = useRef<HTMLElement>(null);
    const row1Ref = useRef<HTMLDivElement>(null);
    const row2Ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        setIsMounted(true);
    }, []);

    // Infinite marquee animation with GSAP
    useEffect(() => {
        if (!isMounted) return;

        const row1 = row1Ref.current;
        const row2 = row2Ref.current;
        if (!row1 || !row2) return;

        // Calculate the width of one set of brands
        const row1Width = row1.scrollWidth / 2;
        const row2Width = row2.scrollWidth / 2;

        // Row 1: Left to right
        const tl1 = gsap.to(row1, {
            x: -row1Width,
            duration: 25,
            ease: 'none',
            repeat: -1,
            modifiers: {
                x: gsap.utils.unitize((x) => parseFloat(x) % row1Width),
            },
        });

        // Row 2: Right to left (opposite direction)
        gsap.set(row2, { x: -row2Width });
        const tl2 = gsap.to(row2, {
            x: 0,
            duration: 30,
            ease: 'none',
            repeat: -1,
            modifiers: {
                x: gsap.utils.unitize((x) => {
                    const val = parseFloat(x);
                    return val >= 0 ? val - row2Width : val;
                }),
            },
        });

        return () => {
            tl1.kill();
            tl2.kill();
        };
    }, [isMounted]);

    return (
        <section
            ref={sectionRef}
            id="brands"
            className="relative w-full py-20 lg:py-28 overflow-hidden bg-surface z-20 border-y border-white/5"
        >
            {/* Gradient overlays for fade effect */}
            <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-surface to-transparent z-10 pointer-events-none" />
            <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-surface to-transparent z-10 pointer-events-none" />

            {/* Header - UX Framework Applied */}
            <div className="text-center mb-12 px-6">
                <span className="inline-block text-xs uppercase tracking-[0.12em] text-yellow font-medium mb-3">
                    OEM-Certified Partners
                </span>
                <h2 className="font-heading font-bold text-3xl lg:text-4xl text-white">
                    Authorized Equipment Brands
                </h2>
                <p className="text-white/60 text-sm mt-3 max-w-2xl mx-auto">
                    Genuine parts from the world's leading heavy equipment manufacturers
                </p>
            </div>

            {/* Marquee Row 1 - Left to Right */}
            <div className="relative overflow-hidden mb-6">
                <div
                    ref={row1Ref}
                    className="flex gap-8 lg:gap-12 will-change-transform"
                    style={{ width: 'max-content' }}
                >
                    {brandsRow1.map((brand, index) => (
                        <div
                            key={index}
                            className="flex items-center gap-8 lg:gap-12"
                        >
                            <span className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl xl:text-6xl text-white/40 hover:text-yellow transition-colors duration-300 whitespace-nowrap cursor-default">
                                {brand}
                            </span>
                            <span className="text-yellow/40 text-2xl lg:text-3xl">•</span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Marquee Row 2 - Right to Left */}
            <div className="relative overflow-hidden">
                <div
                    ref={row2Ref}
                    className="flex gap-8 lg:gap-12 will-change-transform"
                    style={{ width: 'max-content' }}
                >
                    {brandsRow2.map((brand, index) => (
                        <div
                            key={index}
                            className="flex items-center gap-8 lg:gap-12"
                        >
                            <span className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl xl:text-6xl text-white/30 hover:text-yellow transition-colors duration-300 whitespace-nowrap cursor-default">
                                {brand}
                            </span>
                            <span className="text-yellow/30 text-2xl lg:text-3xl">•</span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Trust Line - UX Framework: Professional, certification-focused */}
            <p className="text-center text-sm lg:text-base text-white/50 mt-12 px-6">
                Saudi Horizon — Certified distributor of genuine OEM components
            </p>
        </section>
    );
}
