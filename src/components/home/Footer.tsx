"use client";

import { useRef, useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
    Phone,
    Mail,
    MapPin,
    MessageCircle,
    Facebook,
    Twitter,
    Instagram,
    Linkedin,
    Send,
} from 'lucide-react';

if (typeof window !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
}

const quickLinks = [
    { label: 'Home', href: '#' },
    { label: 'Spare Parts', href: '#categories' },
    { label: 'Equipment', href: '#' },
    { label: 'About Us', href: '#why-choose' },
    { label: 'Contact', href: '#contact' },
];

const products = [
    'Engine Components',
    'Hydraulic Systems',
    'Electrical Parts',
    'Undercarriage',
    'Transmission',
    'Attachments',
];

export function Footer() {
    const [isMounted, setIsMounted] = useState(false);
    const sectionRef = useRef<HTMLElement>(null);
    const columnsRef = useRef<HTMLDivElement>(null);
    const newsletterRef = useRef<HTMLDivElement>(null);
    const [email, setEmail] = useState('');

    useEffect(() => {
        setIsMounted(true);
    }, []);

    useEffect(() => {
        if (!isMounted) return;
        const section = sectionRef.current;
        if (!section) return;

        const ctx = gsap.context(() => {
            // Columns animation
            if (columnsRef.current) {
                const columns = columnsRef.current.querySelectorAll('.footer-column');
                gsap.fromTo(
                    columns,
                    { y: 24, opacity: 0 },
                    {
                        y: 0,
                        opacity: 1,
                        duration: 0.6,
                        stagger: 0.08,
                        ease: 'power2.out',
                        scrollTrigger: {
                            trigger: columnsRef.current,
                            start: 'top 85%',
                            toggleActions: 'play none none reverse',
                        },
                    }
                );
            }

            // Newsletter animation
            gsap.fromTo(
                newsletterRef.current,
                { y: 16, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.6,
                    ease: 'power2.out',
                    scrollTrigger: {
                        trigger: newsletterRef.current,
                        start: 'top 90%',
                        toggleActions: 'play none none reverse',
                    },
                }
            );
        }, section);

        return () => ctx.revert();
    }, [isMounted]);

    const handleSubscribe = (e: React.FormEvent) => {
        e.preventDefault();
        // UX Framework: Success message would go here
        // "Subscription confirmed. You'll receive monthly industry updates and product announcements."
        setEmail('');
    };

    return (
        <footer
            ref={sectionRef}
            className="relative w-full bg-navy z-[90] pt-16 lg:pt-20 pb-8"
        >
            <div className="px-6 lg:px-24">
                {/* Main Footer Content */}
                <div
                    ref={columnsRef}
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 pb-12 border-b border-white/10"
                >
                    {/* Brand Column - UX Framework: Professional, certification-focused */}
                    <div className="footer-column">
                        <a href="#" className="flex items-center gap-2 mb-4">
                            <div className="w-10 h-10 bg-yellow rounded-lg flex items-center justify-center">
                                <span className="text-navy font-bold text-sm">SH</span>
                            </div>
                            <span className="font-heading font-bold text-xl text-white">
                                Saudi Horizon Co.
                            </span>
                        </a>
                        <p className="text-white/60 text-sm mb-6 leading-relaxed">
                            OEM-certified parts distributor for heavy equipment. Authorized supplier of engine, turbocharger, electrical, transmission, and hydraulic components.
                        </p>
                        <div className="flex gap-3">
                            {[Facebook, Twitter, Instagram, Linkedin].map((Icon, index) => (
                                <a
                                    key={index}
                                    href="#"
                                    className="w-9 h-9 bg-white/5 hover:bg-yellow/20 rounded-lg flex items-center justify-center text-white/60 hover:text-yellow transition-colors"
                                    aria-label={`Follow us on ${Icon.name}`}
                                >
                                    <Icon className="w-4 h-4" />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div className="footer-column">
                        <h4 className="font-heading font-semibold text-white mb-4">
                            Quick Links
                        </h4>
                        <ul className="space-y-2.5">
                            {quickLinks.map((link, index) => (
                                <li key={index}>
                                    <a
                                        href={link.href}
                                        className="text-white/60 hover:text-yellow transition-colors text-sm"
                                    >
                                        {link.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Products - UX Framework: System-focused */}
                    <div className="footer-column">
                        <h4 className="font-heading font-semibold text-white mb-4">
                            Product Categories
                        </h4>
                        <ul className="space-y-2.5">
                            {products.map((product, index) => (
                                <li key={index}>
                                    <a
                                        href="#"
                                        className="text-white/60 hover:text-yellow transition-colors text-sm"
                                    >
                                        {product}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact - UX Framework: Action-oriented */}
                    <div className="footer-column">
                        <h4 className="font-heading font-semibold text-white mb-4">
                            Technical Support
                        </h4>
                        <ul className="space-y-3">
                            <li className="flex items-start gap-3">
                                <Phone className="w-4 h-4 text-yellow mt-0.5 flex-shrink-0" />
                                <span className="text-white/60 text-sm">+966 57 019 6677</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <Mail className="w-4 h-4 text-yellow mt-0.5 flex-shrink-0" />
                                <span className="text-white/60 text-sm">
                                    sales@saudihorizon.online
                                </span>
                            </li>
                            <li className="flex items-start gap-3">
                                <MapPin className="w-4 h-4 text-yellow mt-0.5 flex-shrink-0" />
                                <span className="text-white/60 text-sm">
                                    Al-Noor Mall, Kuwait Bay — Al-Noor District
                                </span>
                            </li>
                        </ul>
                        <Button
                            variant="outline"
                            className="mt-4 border-yellow/50 text-yellow hover:bg-yellow/10"
                        >
                            <MessageCircle className="w-4 h-4 mr-2" />
                            WhatsApp Support
                        </Button>
                    </div>
                </div>

                {/* Newsletter - UX Framework: Value-clear CTA */}
                <div
                    ref={newsletterRef}
                    className="py-10 border-b border-white/10 text-center"
                >
                    <h4 className="font-heading font-semibold text-white mb-2">
                        Industry Updates & New Stock Alerts
                    </h4>
                    <p className="text-white/60 text-sm mb-4">
                        Receive monthly notifications on new arrivals, technical bulletins, and exclusive offers.
                    </p>
                    <form
                        onSubmit={handleSubscribe}
                        className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
                    >
                        <Input
                            type="email"
                            placeholder="Enter your email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            className="flex-1"
                        />
                        <Button type="submit" className="bg-yellow hover:bg-yellow/90 text-navy">
                            <Send className="w-4 h-4 mr-2" />
                            Subscribe
                        </Button>
                    </form>
                </div>

                {/* Bottom Bar */}
                <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <p className="text-white/40 text-sm">
                        © 2026 Saudi Horizon Co. All rights reserved.
                    </p>
                    <div className="flex gap-6">
                        <a
                            href="#"
                            className="text-white/40 hover:text-white/60 text-sm transition-colors"
                        >
                            Privacy Policy
                        </a>
                        <a
                            href="#"
                            className="text-white/40 hover:text-white/60 text-sm transition-colors"
                        >
                            Terms of Service
                        </a>
                        <a
                            href="#"
                            className="text-white/40 hover:text-white/60 text-sm transition-colors"
                        >
                            Contact Us
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
