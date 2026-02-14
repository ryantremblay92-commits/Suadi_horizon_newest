"use client";

import { motion } from "framer-motion";
import { Truck, ShieldCheck, HeadphonesIcon, Hammer, Globe, Clock } from "lucide-react";

const services = [
    {
        icon: Globe,
        title: "Global Shipping",
        description: "We deliver heavy equipment parts to anywhere in the world with reliable logistics partners.",
    },
    {
        icon: ShieldCheck,
        title: "OEM Quality Guarantee",
        description: "All our parts meet or exceed OEM specifications, ensuring durability and performance.",
    },
    {
        icon: HeadphonesIcon,
        title: "Expert Technical Support",
        description: "Our team of engineers is available 24/7 to assist you with compatibility and installation questions.",
    },
    {
        icon: Hammer,
        title: "Field Maintenance",
        description: "On-site repair and maintenance services available within Saudi Arabia for heavy machinery.",
    },
    {
        icon: Truck,
        title: "Fast Delivery",
        description: "Same-day dispatch for in-stock items to minimize your equipment downtime.",
    },
    {
        icon: Clock,
        title: "Sourcing Service",
        description: "Can't find a part? We specialize in sourcing hard-to-find components for obsolete models.",
    },
];

export function ServicesSection() {
    return (
        <section className="py-16 px-4 bg-gray-900 border-t border-gray-800">
            <div className="max-w-7xl mx-auto">
                <motion.div
                    className="text-center mb-12"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <span className="text-primary font-medium tracking-wider uppercase text-sm">Our Expertise</span>
                    <h2 className="text-3xl lg:text-4xl font-bold mt-2 text-white">Comprehensive Services</h2>
                    <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
                        Beyond just parts, we provide complete solutions to keep your heavy equipment running efficiently.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <motion.div
                            key={service.title}
                            className="bg-gray-800 p-8 rounded-2xl border border-gray-700 hover:border-primary/50 transition-colors group"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                                <service.icon className="w-6 h-6 text-primary" />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-3">{service.title}</h3>
                            <p className="text-gray-400 leading-relaxed">{service.description}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
