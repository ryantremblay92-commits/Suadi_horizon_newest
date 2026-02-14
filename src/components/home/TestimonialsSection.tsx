"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const testimonials = [
    {
        name: "Ahmed Al-Sayed",
        role: "Fleet Manager, Construction Co.",
        content: "Saudi Horizon has been our go-to supplier for CAT engine parts for over 5 years. Their delivery speed is unmatched in the region.",
        initials: "AA",
    },
    {
        name: "John Smith",
        role: "Operations Director, Mining Logistics",
        content: "The technical team helped us identify the exact hydraulic pump needed for our vintage excavator. Saved us weeks of downtime.",
        initials: "JS",
    },
    {
        name: "Faisal Rahman",
        role: "Maintenance Supervisor",
        content: "Genuine parts at competitive prices. I appreciate the transparency and the professional support provided by the sales team.",
        initials: "FR",
    },
];

export function TestimonialsSection() {
    return (
        <section className="py-20 px-4 bg-gray-800 relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-10 pointer-events-none">
                <div className="absolute -top-1/2 -left-1/4 w-[1000px] h-[1000px] rounded-full bg-primary/20 blur-[100px]" />
            </div>

            <div className="max-w-7xl mx-auto relative z-10">
                <motion.div
                    className="text-center mb-16"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <span className="text-primary font-medium tracking-wider uppercase text-sm">Testimonials</span>
                    <h2 className="text-3xl lg:text-4xl font-bold mt-2 text-white">What Our Clients Say</h2>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {testimonials.map((testimonial, index) => (
                        <motion.div
                            key={testimonial.name}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2 }}
                        >
                            <Card className="h-full bg-gray-900/50 border-gray-700 backdrop-blur-sm">
                                <CardContent className="p-8 flex flex-col h-full">
                                    <Quote className="w-10 h-10 text-primary/40 mb-6" />
                                    <p className="text-gray-300 mb-6 italic text-lg leading-relaxed flex-grow">
                                        "{testimonial.content}"
                                    </p>
                                    <div className="flex items-center gap-4 mt-auto">
                                        <Avatar className="h-12 w-12 border-2 border-primary/20">
                                            <AvatarFallback className="bg-primary/20 text-primary font-bold">
                                                {testimonial.initials}
                                            </AvatarFallback>
                                        </Avatar>
                                        <div>
                                            <div className="font-bold text-white">{testimonial.name}</div>
                                            <div className="text-sm text-primary">{testimonial.role}</div>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
