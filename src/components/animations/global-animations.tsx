"use client"

import { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { usePathname } from 'next/navigation'

if (typeof window !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger, useGSAP)
}

export function GlobalAnimations() {
    const pathname = usePathname()
    const containerRef = useRef<HTMLDivElement>(null)

    useGSAP(() => {
        // Kill existing scroll triggers to prevent duplicates on navigation
        ScrollTrigger.getAll().forEach(t => t.kill())

        // Ensure elements are available
        const sections = document.querySelectorAll('section')

        sections.forEach((section) => {
            // Animate the section itself
            gsap.fromTo(section,
                { opacity: 0 },
                {
                    opacity: 1,
                    duration: 1,
                    ease: "power2.out",
                    scrollTrigger: {
                        trigger: section,
                        start: "top 85%"
                    }
                }
            )

            // Animate glass cards or internal elements with stagger
            // Using small Y values to prevent extending the scrollable page height
            const cards = section.querySelectorAll('.glass-card, .group')
            if (cards.length > 0) {
                gsap.fromTo(cards,
                    { opacity: 0, y: 20 },
                    {
                        opacity: 1,
                        y: 0,
                        duration: 0.8,
                        stagger: 0.1,
                        ease: "power2.out",
                        scrollTrigger: {
                            trigger: section,
                            start: "top 75%"
                        }
                    }
                )
            }
        })

        // Refresh scroll trigger after a small delay to handle layout shifts
        setTimeout(() => {
            ScrollTrigger.refresh()
        }, 500)
    }, { dependencies: [pathname] })

    return null
}
