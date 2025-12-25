'use client'

import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { ArrowDown, Download, Mail } from 'lucide-react'
import { useState, useEffect } from 'react'

export default function Hero() {
    const roles = ["Developer", "Explorer", "Wanderer"]
    const [roleIndex, setRoleIndex] = useState(0)
    const [text, setText] = useState("")
    const [isDeleting, setIsDeleting] = useState(false)

    // Tilt Effect Variables
    const x = useMotionValue(0)
    const y = useMotionValue(0)

    const mouseXSpring = useSpring(x)
    const mouseYSpring = useSpring(y)

    const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["17.5deg", "-17.5deg"])
    const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-17.5deg", "17.5deg"])

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
        const rect = e.currentTarget.getBoundingClientRect()

        const width = rect.width
        const height = rect.height

        const mouseX = e.clientX - rect.left
        const mouseY = e.clientY - rect.top

        const xPct = mouseX / width - 0.5
        const yPct = mouseY / height - 0.5

        x.set(xPct)
        y.set(yPct)
    }

    const handleMouseLeave = () => {
        x.set(0)
        y.set(0)
    }

    useEffect(() => {
        const currentRole = roles[roleIndex]
        const typeSpeed = isDeleting ? 50 : 150

        if (!isDeleting && text === currentRole) {
            setTimeout(() => setIsDeleting(true), 1500)
            return
        }

        if (isDeleting && text === "") {
            setIsDeleting(false)
            setRoleIndex((prev) => (prev + 1) % roles.length)
            return
        }

        const timer = setTimeout(() => {
            setText(prev => isDeleting ? currentRole.substring(0, prev.length - 1) : currentRole.substring(0, prev.length + 1))
        }, typeSpeed)

        return () => clearTimeout(timer)
    }, [text, isDeleting, roleIndex])

    return (
        <section id="home" className="min-h-screen flex items-center justify-center pt-24 relative overflow-hidden">
            <div className="max-w-7xl w-full px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                <motion.div
                    className="flex flex-col gap-6 z-10"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    <h2 className="text-2xl text-primary font-semibold">Hello, I'm</h2>
                    <h1 className="text-6xl md:text-7xl font-extrabold tracking-tight bg-gradient-to-r from-foreground to-muted-foreground bg-clip-text text-transparent leading-[1.1]">
                        Shantanu Saini
                    </h1>
                    <h3 className="text-3xl text-muted-foreground font-medium h-10">
                        {text}<span className="animate-pulse">|</span>
                    </h3>
                    <p className="text-lg text-muted-foreground max-w-xl leading-relaxed">
                        Passionate about creating modern web experiences and solving complex problems with code.
                    </p>

                    <div className="flex gap-4 mt-4">
                        <a href="#contact" className="flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-full font-semibold hover:translate-y-[-2px] hover:shadow-lg hover:shadow-primary/30 transition-all duration-200">
                            Contact Me <Mail size={20} />
                        </a>
                        <a href="/cv.pdf" download className="flex items-center gap-2 bg-secondary text-secondary-foreground px-6 py-3 rounded-full font-semibold border border-border hover:bg-muted transition-colors">
                            Download CV <Download size={20} />
                        </a>
                    </div>
                </motion.div>

                <motion.div
                    className="relative flex justify-center items-center perspective-1000"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    onMouseMove={handleMouseMove}
                    onMouseLeave={handleMouseLeave}
                    style={{ perspective: 1000 }}
                >
                    <div className="absolute w-[400px] h-[400px] bg-gradient-to-br from-primary to-accent rounded-full blur-[100px] opacity-20 z-0 pointer-events-none"></div>
                    <motion.div
                        className="relative w-[300px] h-[300px] rounded-full overflow-hidden border-4 border-border z-10 shadow-2xl cursor-pointer"
                        style={{
                            rotateX,
                            rotateY,
                        }}
                    >
                        <img
                            src="https://github.com/shantanu-saini.png"
                            alt="Shantanu Saini"
                            className="w-full h-full object-cover"
                        />
                    </motion.div>
                </motion.div>

                <motion.a
                    href="#about"
                    className="absolute bottom-8 left-1/2 -translate-x-1/2 text-muted-foreground cursor-pointer"
                    animate={{ y: [0, 10, 0] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                >
                    <ArrowDown size={32} />
                </motion.a>
            </div>
        </section>
    )
}
