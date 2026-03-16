"use client"

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

export function InteractiveBackground() {
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
    const [isMounted, setIsMounted] = useState(false)

    useEffect(() => {
        setIsMounted(true)
        const updateMousePosition = (e: MouseEvent) => {
            setMousePosition({
                x: e.clientX,
                y: e.clientY
            })
        }

        window.addEventListener("mousemove", updateMousePosition)

        return () => window.removeEventListener("mousemove", updateMousePosition)
    }, [])

    if (!isMounted) return null

    return (
        <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
            {/* Base Animated Background Glows */}
            <motion.div
                className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-indigo-500/20 rounded-full blur-[120px] mix-blend-multiply dark:mix-blend-screen opacity-70"
                animate={{
                    x: [0, 100, -50, 0],
                    y: [0, 50, 100, 0],
                    scale: [1, 1.1, 0.9, 1],
                    opacity: [0.5, 0.8, 0.5]
                }}
                transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
            />
            <motion.div
                className="absolute top-[10%] right-[-20%] w-[50%] h-[50%] bg-purple-500/20 rounded-full blur-[120px] mix-blend-multiply dark:mix-blend-screen opacity-70"
                animate={{
                    x: [0, -150, 50, 0],
                    y: [0, 150, -50, 0],
                    scale: [1, 1.2, 0.8, 1],
                    opacity: [0.5, 0.7, 0.5]
                }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            />
            <motion.div
                className="absolute bottom-[-10%] left-[10%] w-[70%] h-[70%] bg-pink-500/20 rounded-full blur-[150px] mix-blend-multiply dark:mix-blend-screen opacity-70"
                animate={{
                    x: [0, 100, -100, 0],
                    y: [0, -100, 50, 0],
                    scale: [1, 1.1, 0.95, 1],
                    opacity: [0.4, 0.7, 0.4]
                }}
                transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
            />

            {/* Interactive Cursor Follower Glow */}
            <motion.div
                className="absolute w-[600px] h-[600px] bg-indigo-500/10 dark:bg-indigo-400/10 rounded-full blur-[120px] mix-blend-multiply dark:mix-blend-screen pointer-events-none"
                animate={{
                    x: mousePosition.x - 300,
                    y: mousePosition.y - 300,
                }}
                transition={{
                    type: "spring",
                    stiffness: 150,
                    damping: 15,
                    mass: 0.5
                }}
            />

            {/* Secondary softer follower */}
            <motion.div
                className="absolute w-[400px] h-[400px] bg-purple-500/10 dark:bg-purple-400/10 rounded-full blur-[100px] mix-blend-multiply dark:mix-blend-screen pointer-events-none"
                animate={{
                    x: mousePosition.x - 200,
                    y: mousePosition.y - 200,
                }}
                transition={{
                    type: "spring",
                    stiffness: 100,
                    damping: 20,
                    mass: 0.8
                }}
            />
        </div>
    )
}
