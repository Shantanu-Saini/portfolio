'use client'

import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

export default function CursorGlow() {
    const mouseX = useMotionValue(0)
    const mouseY = useMotionValue(0)

    // Smooth out the movement
    const springConfig = { damping: 20, stiffness: 300, mass: 0.5 }
    const x = useSpring(mouseX, springConfig)
    const y = useSpring(mouseY, springConfig)

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            mouseX.set(e.clientX - 200) // Center the 400px circle
            mouseY.set(e.clientY - 200)
        }

        window.addEventListener('mousemove', handleMouseMove)
        return () => window.removeEventListener('mousemove', handleMouseMove)
    }, [mouseX, mouseY])

    return (
        <motion.div
            className="fixed top-0 left-0 w-[400px] h-[400px] bg-primary/20 rounded-full blur-[100px] pointer-events-none z-0 mix-blend-screen"
            style={{ x, y }}
        />
    )
}
