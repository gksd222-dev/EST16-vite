'use client'

import { useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { ScrollSmoother } from "gsap/ScrollSmoother"
import { useGSAP } from "@gsap/react"

gsap.registerPlugin(useGSAP, ScrollTrigger, ScrollSmoother)

interface SmoothScrollProps {
  children: React.ReactNode
}

function SmoothScroll({ children }: SmoothScrollProps) {
  const wrapperRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    ScrollSmoother.create({
      wrapper: wrapperRef.current,
      content: contentRef.current,
      smooth: 1.2,        // 스크롤이 따라오는 시간(초)
      effects: true,      // data-speed / data-lag 속성 사용 가능
      smoothTouch: 0.1,   // 모바일 터치는 약하게
    })
    // 언마운트 시 useGSAP이 smoother를 자동으로 kill
  }, { scope: wrapperRef })

  return (
    <div id="smooth-wrapper" ref={wrapperRef}>
      <div id="smooth-content" ref={contentRef} className="min-h-screen flex flex-col">
        {children}
      </div>
    </div>
  )
}
export default SmoothScroll
