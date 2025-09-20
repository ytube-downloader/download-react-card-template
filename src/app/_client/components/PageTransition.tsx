'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'

export default function PageTransition() {
  const pathname = usePathname()

  useEffect(() => {
    // Trigger transition on route change
    document.body.classList.remove('fade-in')
    document.body.classList.add('page-transition')
    
    const timer = setTimeout(() => {
      document.body.classList.add('fade-in')
    }, 50)

    return () => clearTimeout(timer)
  }, [pathname])

  return null
}