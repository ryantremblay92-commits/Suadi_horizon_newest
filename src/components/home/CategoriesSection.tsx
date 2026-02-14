"use client";

import { useRef, useEffect, useState, useCallback } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Wrench, Zap, Cog, Layers, Box, Settings } from 'lucide-react';

if (typeof window !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
}

const categories = [
    {
        title: 'Engine Parts',
        image: '/images/category_engine.jpg',
        count: '120+',
        icon: Cog,
        color: 'from-orange-500/20 to-red-500/20',
    },
    {
        title: 'Hydraulic Systems',
        image: '/images/category_hydraulics.jpg',
        count: '85+',
        icon: Layers,
        color: 'from-blue-500/20 to-cyan-500/20',
    },
    {
        title: 'Electrical Components',
        image: '/images/category_electrical.jpg',
        count: '200+',
        icon: Zap,
        color: 'from-yellow-500/20 to-amber-500/20',
    },
    {
        title: 'Undercarriage',
        image: '/images/category_undercarriage.jpg',
        count: '95+',
        icon: Box,
        color: 'from-green-500/20 to-emerald-500/20',
    },
    {
        title: 'Transmission',
        image: '/images/category_transmission.jpg',
        count: '60+',
        icon: Settings,
        color: 'from-purple-500/20 to-violet-500/20',
    },
    {
        title: 'Attachments',
        image: '/images/category_attachments.jpg',
        count: '160+',
        icon: Wrench,
        color: 'from-pink-500/20 to-rose-500/20',
    },
];

// 3D Tilt Card Component
function TiltCard({ category, index }: { category: typeof categories[0]; index: number }) {
    const cardRef = useRef<HTMLDivElement>(null);
    const glowRef = useRef<HTMLDivElement>(null);
    const [isHovered, setIsHovered] = useState(false);

    const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
        const card = cardRef.current;
        const glow = glowRef.current;
        if (!card || !glow) return;

        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        // Calculate rotation (max 8 degrees)
        const rotateX = ((y - centerY) / centerY) * -8;
        const rotateY = ((x - centerX) / centerX) * 8;

        // Apply 3D transform
        gsap.to(card, {
            rotateX,
            rotateY,
            scale: 1.02,
            duration: 0.3,
            ease: 'power2.out',
        });

        // Move glow to cursor position
        gsap.to(glow, {
            x: x - 100,
            y: y - 100,
            opacity: 0.6,
            duration: 0.3,
        });
    }, []);

    const handleMouseLeave = useCallback(() => {
        const card = cardRef.current;
        const glow = glowRef.current;
        if (!card || !glow) return;

        gsap.to(card, {
            rotateX: 0,
            rotateY: 0,
            scale: 1,
            duration: 0.5,
            ease: 'power2.out',
        });

        gsap.to(glow, {
            opacity: 0,
            duration: 0.3,
        });
    }, []);

    const Icon = category.icon;

    return (
        <div
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            onMouseEnter={() => setIsHovered(true)}
            className="group relative overflow-hidden rounded-lg border border-white/5 bg-card/50 backdrop-blur-sm transition-all duration-300 hover:border-primary/20 cursor-pointer gpu-accelerated will-change-transform"
            style={{
                perspective: '1000px',
                transformStyle: 'preserve-3d',
            }}
        >
            {/* Glow effect */}
            <div
                ref={glowRef}
                className={`absolute w-[200px] h-[200px] rounded-full bg-gradient-radial ${category.color} blur-3xl opacity-0 pointer-events-none`}
            />

            {/* Image */}
            <div className="relative aspect-[16/10] overflow-hidden">
                <img
                    src={category.image}
                    alt={category.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale-[0.3] group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/50 to-transparent" />

                {/* Floating Icon */}
                <div
                    className="absolute top-4 right-4 w-12 h-12 bg-surface/50 backdrop-blur-sm rounded-xl flex items-center justify-center border border-white/10 group-hover:bg-primary/20 group-hover:border-primary/40 transition-all duration-300"
                    style={{
                        transform: isHovered ? 'translateZ(30px) rotate(-5deg)' : 'translateZ(0)',
                        transition: 'transform 0.3s ease-out',
                    }}
                >
                    <Icon className="w-6 h-6 text-foreground group-hover:text-primary transition-colors" />
                </div>
            </div>

            {/* Content */}
            <div
                className="absolute bottom-0 left-0 right-0 p-5"
                style={{
                    transform: isHovered ? 'translateZ(20px)' : 'translateZ(0)',
                    transition: 'transform 0.3s ease-out',
                }}
            >
                <div className="flex items-end justify-between">
                    <div>
                        <h3 className="font-heading font-semibold text-xl text-foreground mb-2 group-hover:text-primary transition-colors duration-300">
                            {category.title}
                        </h3>
                        <div className="flex items-center gap-2">
                            <div className="w-8 h-1 bg-primary/60 group-hover:w-16 transition-all duration-500 rounded-full" />
                            <span className="text-xs text-muted-foreground group-hover:text-foreground transition-colors">
                                {category.count} parts
                            </span>
                        </div>
                    </div>
                    <div className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                        <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-background transition-colors" />
                    </div>
                </div>
            </div>

            {/* Shimmer effect on hover */}
            <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{
                    background: 'linear-gradient(105deg, transparent 20%, rgba(255,255,255,0.03) 50%, transparent 80%)',
                    transform: 'translateX(-100%)',
                    animation: isHovered ? 'shimmer 1.5s ease-in-out' : 'none',
                }}
            />
        </div>
    );
}

export function CategoriesSection() {
    const [isMounted, setIsMounted] = useState(false);
    const sectionRef = useRef<HTMLElement>(null);
    const headerRef = useRef<HTMLDivElement>(null);
    const cardsRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        setIsMounted(true);
    }, []);

    useEffect(() => {
        if (!isMounted) return;
        const section = sectionRef.current;
        if (!section) return;

        const ctx = gsap.context(() => {
            // Header animation
            gsap.fromTo(
                headerRef.current,
                { y: 30, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.8,
                    ease: 'power2.out',
                    scrollTrigger: {
                        trigger: headerRef.current,
                        start: 'top 85%',
                        toggleActions: 'play none none reverse',
                    },
                }
            );

            // Cards staggered entrance with 3D effect
            if (cardsRef.current) {
                const cards = cardsRef.current.querySelectorAll('.category-card');
                gsap.fromTo(
                    cards,
                    {
                        y: 60,
                        opacity: 0,
                        rotateX: 15,
                        scale: 0.9,
                    },
                    {
                        y: 0,
                        opacity: 1,
                        rotateX: 0,
                        scale: 1,
                        duration: 0.8,
                        stagger: 0.1,
                        ease: 'power3.out',
                        scrollTrigger: {
                            trigger: cardsRef.current,
                            start: 'top 80%',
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
            id="categories"
            className="relative w-full bg-background z-40 py-24 lg:py-32 border-t border-white/5"
        >
            {/* Background gradient orbs */}
            <div className="absolute top-20 left-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
            <div className="absolute bottom-20 right-10 w-96 h-96 bg-primary/5 rounded-full blur-3xl opacity-50" />

            <div className="relative px-6 lg:px-[6vw]">
                {/* Header */}
                <div
                    ref={headerRef}
                    className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-16"
                >
                    <div>
                        <span className="inline-block text-xs uppercase tracking-[0.12em] text-accent font-medium mb-3">
                            Find Your Parts
                        </span>
                        <h2 className="font-heading font-bold text-4xl sm:text-5xl lg:text-6xl text-foreground mb-4">
                            Parts by Equipment Type
                        </h2>
                        <p className="text-muted-foreground max-w-xl text-lg">
                            Locate the exact components you need—OEM and aftermarket options for all major equipment brands.
                        </p>
                    </div>
                    <a
                        href="#"
                        className="inline-flex items-center gap-2 text-primary hover:text-primary-light transition-colors font-medium group"
                    >
                        View all categories
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </a>
                </div>

                {/* Categories Grid with 3D Cards */}
                <div
                    ref={cardsRef}
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
                    style={{ perspective: '1000px' }}
                >
                    {categories.map((category, index) => (
                        <TiltCard key={index} category={category} index={index} />
                    ))}
                </div>
            </div>

            {/* CSS for shimmer animation */}
            <style jsx>{`
                @keyframes shimmer {
                    0% { transform: translateX(-100%); }
                    100% { transform: translateX(100%); }
                }
            `}</style>
        </section>
    );
}
