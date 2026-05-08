'use client'

import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { useRef } from 'react'

export const useLandingLayoutAnimation = () => {
  const layoutRef = useRef<HTMLDivElement>(null)
  const bannerRef = useRef<HTMLDivElement>(null)
  const headerRef = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      if (!bannerRef.current || !headerRef.current) return

      // Animate banner and header slide down
      gsap.to([bannerRef.current, headerRef.current], {
        delay: 1.4,
        opacity: 1,
        duration: 0.5,
        y: 0,
        ease: 'power2.out',
      })
    },
    { scope: layoutRef }
  )

  return {
    layoutRef,
    bannerRef,
    headerRef,
  }
}
