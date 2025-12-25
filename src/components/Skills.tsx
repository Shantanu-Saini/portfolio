'use client'

import { motion } from 'framer-motion'
import {
    FaJava, FaJs, FaReact, FaNodeJs, FaHtml5, FaCss3Alt, FaGitAlt, FaGithub
} from 'react-icons/fa'
import {
    SiCplusplus, SiC, SiTypescript, SiNextdotjs, SiTailwindcss, SiBootstrap,
    SiExpress, SiMongodb, SiMysql, SiPostman, SiVercel
} from 'react-icons/si'

const skills = {
    Languages: [
        { name: 'C', icon: SiC },
        { name: 'C++', icon: SiCplusplus },
        { name: 'Java', icon: FaJava },
        { name: 'JavaScript', icon: FaJs },
        { name: 'TypeScript', icon: SiTypescript }
    ],
    Frontend: [
        { name: 'React', icon: FaReact },
        { name: 'Next.js', icon: SiNextdotjs },
        { name: 'Tailwind CSS', icon: SiTailwindcss },
        { name: 'Bootstrap', icon: SiBootstrap },
        { name: 'HTML5', icon: FaHtml5 },
        { name: 'CSS3', icon: FaCss3Alt }
    ],
    Backend: [
        { name: 'Node.js', icon: FaNodeJs },
        { name: 'Express.js', icon: SiExpress },
        { name: 'MongoDB', icon: SiMongodb },
        { name: 'MySQL', icon: SiMysql }
    ],
    Tools: [
        { name: 'Git', icon: FaGitAlt },
        { name: 'GitHub', icon: FaGithub },
        { name: 'Postman', icon: SiPostman },
        { name: 'Vercel', icon: SiVercel }
    ]
}

export default function Skills() {
    return (
        <section id="skills" className="py-24">
            <div className="max-w-7xl mx-auto px-6">
                <motion.div
                    className="text-center mb-16"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <h2 className="text-4xl font-bold mb-2">Skills</h2>
                    <div className="w-16 h-1 bg-primary mx-auto rounded-full"></div>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {Object.entries(skills).map(([category, items], index) => (
                        <motion.div
                            key={category}
                            className="p-8 bg-card border border-border rounded-xl hover:translate-y-[-5px] hover:border-primary transition-all duration-300"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <h3 className="text-xl font-semibold mb-6 text-primary">{category}</h3>
                            <div className="flex flex-wrap gap-3">
                                {items.map((skill) => (
                                    <div
                                        key={skill.name}
                                        className="flex items-center gap-2 px-3 py-2 bg-background border border-border rounded-full text-sm text-muted-foreground hover:bg-primary hover:text-primary-foreground hover:border-primary transition-colors duration-200"
                                    >
                                        <skill.icon size={16} />
                                        <span>{skill.name}</span>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
