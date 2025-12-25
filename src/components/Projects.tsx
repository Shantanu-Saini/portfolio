'use client'

import { motion } from 'framer-motion'
import { ExternalLink, Github } from 'lucide-react'

const projects = [
    {
        title: 'ShopTrackrr',
        description: 'A web application for small businesses to effectively track inventory, sales, and profitability.',
        stack: ['NextJS', 'TypeScript', 'MongoDB'],
        link: '#',
        github: '#'
    },
    {
        title: 'Pretty Good Docs',
        description: 'A web application for editing images and documents.',
        stack: ['NextJS', 'MongoDB', 'Cloudinary'],
        link: '#',
        github: '#'
    },
    {
        title: 'KNIT-KART',
        description: 'A web application for item exchange, enabling users to swap unused items for valuable ones.',
        stack: ['ReactJS', 'Express.js', 'MongoDB'],
        link: '#',
        github: '#'
    }
]

export default function Projects() {
    return (
        <section id="projects" className="py-24 bg-secondary/50">
            <div className="max-w-7xl mx-auto px-6">
                <motion.div
                    className="text-center mb-16"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <h2 className="text-4xl font-bold mb-2">Featured Projects</h2>
                    <div className="w-16 h-1 bg-primary mx-auto rounded-full"></div>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, index) => (
                        <motion.div
                            key={project.title}
                            className="bg-background border border-border rounded-2xl overflow-hidden hover:translate-y-[-5px] hover:shadow-2xl hover:border-primary transition-all duration-300 flex flex-col h-full group"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <div className="p-8 flex flex-col h-full">
                                <h3 className="text-2xl font-bold mb-4 text-foreground group-hover:text-primary transition-colors">{project.title}</h3>
                                <p className="text-muted-foreground leading-relaxed mb-6 flex-grow">{project.description}</p>
                                <div className="flex flex-wrap gap-2 mb-6">
                                    {project.stack.map(tech => (
                                        <span key={tech} className="text-xs font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full border border-primary/20">
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                                <div className="flex gap-4 mt-auto">
                                    <a href={project.github} className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors">
                                        <Github size={18} /> Code
                                    </a>
                                    <a href={project.link} className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors">
                                        <ExternalLink size={18} /> Demo
                                    </a>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
