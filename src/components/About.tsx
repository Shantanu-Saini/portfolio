'use client'

import { motion } from 'framer-motion'
import { Briefcase, GraduationCap, Globe } from 'lucide-react'

const timeline = [
    {
        year: '2024 - Present',
        title: 'SDE at FireAI',
        description: 'Started my career as a Software Development Engineer, building scalable backend systems and modern frontend interfaces.',
        type: 'work',
        icon: Briefcase
    },
    {
        year: '2024',
        title: 'Completed MCA',
        description: 'Graduated from Kamla Nehru Institute of Technology with 8.29 CGPA. Specialized in Full Stack Development.',
        type: 'education',
        icon: GraduationCap
    },
    {
        year: '2022',
        title: 'Started MCA',
        description: 'Joined KNIT for Post Graduation to deepen my computer science knowledge.',
        type: 'education',
        icon: GraduationCap
    },
    {
        year: '2021 - 2022',
        title: 'Explored the World',
        description: 'Took a gap year to travel, explore new perspectives, and refine my coding skills independently.',
        type: 'personal',
        icon: Globe
    },
    {
        year: '2021',
        title: 'Completed B.Sc',
        description: 'Graduated from M.J.P Rohilkhand University with 60.51%. Built strong foundations in Science and Math.',
        type: 'education',
        icon: GraduationCap
    },
    {
        year: '2018',
        title: 'Started B.Sc',
        description: 'Began my academic journey in Science/Maths, laying the groundwork for my analytical skills.',
        type: 'education',
        icon: GraduationCap
    },
]

export default function About() {
    return (
        <section id="about" className="py-24">
            <div className="max-w-7xl mx-auto px-6">
                <motion.div
                    className="text-center mb-16"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <h2 className="text-4xl font-bold mb-2">My Journey</h2>
                    <div className="w-16 h-1 bg-primary mx-auto rounded-full mb-6"></div>
                    <p className="max-w-2xl mx-auto text-muted-foreground text-lg">
                        From my early days as a student to becoming a professional developer, here is the path I've traveled.
                    </p>
                </motion.div>

                <div className="relative max-w-4xl mx-auto">
                    {/* Vertical Line */}
                    <div className="absolute left-[28px] md:left-1/2 top-0 bottom-0 w-0.5 bg-border -translate-x-1/2 md:translate-x-0"></div>

                    <div className="flex flex-col gap-12">
                        {timeline.map((item, index) => (
                            <motion.div
                                key={index}
                                className={`relative flex items-center md:justify-between ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
                                initial={{ opacity: 0, y: 50 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-100px" }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                            >
                                {/* Empty Half for Desktop Layout */}
                                <div className="hidden md:block w-1/2" />

                                {/* Timeline Node */}
                                <div className="absolute left-[28px] md:left-1/2 -translate-x-1/2 flex items-center justify-center w-14 h-14 rounded-full bg-background border-4 border-primary z-10 shadow-lg shadow-primary/20">
                                    <item.icon size={24} className="text-primary" />
                                </div>

                                {/* Content Card */}
                                <div className={`w-[calc(100%-80px)] md:w-[calc(50%-40px)] ml-[80px] md:ml-0 p-6 bg-card border border-border rounded-xl hover:border-primary transition-colors duration-300 relative group`}>
                                    {/* Mobile Arrow */}
                                    <div className="absolute top-6 -left-3 border-8 border-transparent border-r-card md:hidden"></div>

                                    {/* Desktop Arrows */}
                                    <div className={`hidden md:block absolute top-[1.6rem] border-8 border-transparent ${index % 2 === 0 ? '-left-3 border-r-card group-hover:border-r-card' : '-right-3 border-l-card group-hover:border-l-card'}`}></div>

                                    <span className="inline-block px-3 py-1 bg-primary/10 text-primary text-xs font-semibold rounded-full mb-3 border border-primary/20">
                                        {item.year}
                                    </span>
                                    <h3 className="text-xl font-bold text-foreground mb-2">{item.title}</h3>
                                    <p className="text-muted-foreground leading-relaxed">{item.description}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}
