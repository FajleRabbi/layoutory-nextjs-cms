'use client'

import { useEffect, useState } from 'react'


interface TocItem {
  id: string
  text: string
  level: number
}

export function TableOfContents() {
  const [headings, setHeadings] = useState<TocItem[]>([])
  const [activeId, setActiveId] = useState<string>('')

  useEffect(() => {
    // Find our main article container (assuming we give it an ID like 'article-content')
    const article = document.getElementById('article-content')
    if (!article) return

    const elements = Array.from(article.querySelectorAll('h2, h3'))
    const toc: TocItem[] = elements.map((el, i) => {
      // Ensure element has an ID
      if (!el.id) {
        el.id = `heading-${i}-${el.textContent?.replace(/\s+/g, '-').toLowerCase() || 'toc'}`
      }
      return {
        id: el.id,
        text: el.textContent || '',
        level: el.nodeName === 'H2' ? 2 : 3
      }
    })

    setHeadings(toc)

    // Intersection Observer for scroll highlighting
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id)
          }
        })
      },
      { rootMargin: '0px 0px -80% 0px', threshold: 1.0 }
    )

    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  if (headings.length === 0) return null

  return (
    <div className="sticky top-32 flex flex-col gap-4 max-h-[calc(100vh-160px)] overflow-y-auto pr-4 hidden lg:flex">
      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Table of Contents</span>
      <ul className="space-y-3">
        {headings.map((heading) => (
          <li
            key={heading.id}
            className={`${heading.level === 3 ? 'ml-4' : ''}`}
          >
            <a
              href={`#${heading.id}`}
              onClick={(e) => {
                e.preventDefault();
                const target = document.getElementById(heading.id);
                if (target) {
                  // Scroll with offset
                  const offsetTop = target.getBoundingClientRect().top + window.scrollY - 100;
                  window.scrollTo({ top: offsetTop, behavior: 'smooth' });
                }
              }}
              className={`text-[14px] font-medium transition-colors line-clamp-2 ${
                activeId === heading.id
                  ? 'text-indigo-600 font-bold'
                  : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {heading.text}
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}
