"use client";

import { useRef, useState, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
}

// UX Framework: Refined B2B stats with technical precision
const stats = [
    { value: 15, suffix: '+', label: 'Years in Heavy Equipment' },
    { value: 1000, suffix: '+', label: 'Fleet Clients Served' },
    { value: 8, suffix: '', label: 'OEM Brand Partners' },
    { value: 5000, suffix: '+', label: 'Certified Components' },
];

// Animated counter component with IntersectionObserver
function AnimatedCounter({ value, suffix }: { value: number; suffix: string }) {
    const [count, setCount] = useState(0);
    const [hasAnimated, setHasAnimated] = useState(false);
    const ref = useRef<HTMLSpanElement>(null);

    useEffect(() => {
        if (typeof window === 'undefined') return;

        const observer = new IntersectionObserver(
            (entries) => {
                if (entries[0].isIntersecting && !hasAnimated) {
                    setHasAnimated(true);
                    // Animate count
                    let start = 0;
                    const duration = 2000;
                    const increment = value / (duration / 16);

                    const timer = setInterval(() => {
                        start += increment;
                        if (start >= value) {
                            setCount(value);
                            clearInterval(timer);
                        } else {
                            setCount(Math.floor(start));
                        }
                    }, 16);
                }
            },
            { threshold: 0.5 }
        );

        if (ref.current) {
            observer.observe(ref.current);
        }

        return () => observer.disconnect();
    }, [value, hasAnimated]);

    return (
        <span ref={ref}>
            {count.toLocaleString()}{suffix}
        </span>
    );
}

export function StatsWall() {
    const [isMounted, setIsMounted] = useState(false);
    const sectionRef = useRef<HTMLElement>(null);
    const statsRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        setIsMounted(true);
    }, []);

    // GSAP ScrollTrigger entrance animation
    useEffect(() => {
        if (!isMounted) return;
        const section = sectionRef.current;
        if (!section) return;

        const ctx = gsap.context(() => {
            if (statsRef.current) {
                const items = statsRef.current.querySelectorAll('.stat-item');
                gsap.fromTo(
                    items,
                    { opacity: 0, y: 20 },
                    {
                        opacity: 1,
                        y: 0,
                        duration: 0.6,
                        stagger: 0.1,
                        ease: 'power2.out',
                        scrollTrigger: {
                            trigger: statsRef.current,
                            start: 'top 85%',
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
            id="stats"
            className="relative w-full bg-surface py-16 lg:py-20 border-y border-white/5"
        >
            <div className="absolute inset-0 bg-blueprint opacity-50" />
            <div className="px-6 lg:px-24 relative z-10">
                <div
                    ref={statsRef}
                    className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12"
                >
                    {stats.map((stat, index) => (
                        <div
                            key={index}
                            className="stat-item text-center p-6 rounded-2xl border border-white/5 hover:border-yellow/20 hover:bg-white/5 transition-all duration-300"
                        >
                            <div className="font-heading font-bold text-4xl sm:text-5xl lg:text-6xl text-gradient-primary mb-2">
                                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                            </div>
                            <p className="text-white/60 text-sm lg:text-base uppercase tracking-wide font-medium">
                                {stat.label}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
