"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { LazyImage } from "@/components/LazyImage";

export function AboutSection() {
    const router = useRouter();

    return (
        <section className="py-20 px-4 bg-gray-900 border-t border-gray-800">
            <div className="max-w-7xl mx-auto">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    <motion.div
                        className="relative"
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-gray-700">
                            <div className="aspect-[4/3] relative">
                                <LazyImage
                                    src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80"
                                    alt="Saudi Horizon Warehouse"
                                    className="object-cover w-full h-full"
                                />
                            </div>
                            <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 to-transparent" />
                        </div>

                        {/* Floating Experience Badge */}
                        <motion.div
                            className="absolute -bottom-6 -right-6 bg-primary text-white p-6 rounded-xl shadow-xl hidden md:block"
                            initial={{ opacity: 0, scale: 0.8 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.3 }}
                        >
                            <div className="text-4xl font-bold">15+</div>
                            <div className="text-sm font-medium opacity-90">Years of<br />Excellence</div>
                        </motion.div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <span className="text-primary font-medium tracking-wider uppercase text-sm">Who We Are</span>
                        <h2 className="text-3xl lg:text-5xl font-bold mt-2 mb-6 text-white leading-tight">
                            Leading Supplier of <span className="text-primary">Heavy Equipment</span> Parts
                        </h2>
                        <p className="text-gray-400 text-lg mb-6 leading-relaxed">
                            Saudi Horizon Co. (شركة الأفق السعودية) has established itself as a premier partner for construction, mining, and industrial sectors across the region. We don't just sell parts; we provide reliability.
                        </p>

                        <ul className="space-y-4 mb-8">
                            {[
                                "Authorized distributor for top global brands",
                                "Extensive inventory of engine and hydraulic components",
                                "Dedicated quality control and testing facility"
                            ].map((item) => (
                                <li key={item} className="flex items-center gap-3 text-gray-300">
                                    <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0" />
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>

                        <Button
                            size="lg"
                            onClick={() => router.push('/about')}
                            className="bg-primary hover:bg-primary/90 text-white font-bold"
                        >
                            Learn More About Us
                            <ArrowRight className="w-4 h-4 ml-2" />
                        </Button>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
