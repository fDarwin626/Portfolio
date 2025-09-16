import { useRef, useEffect } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

const ProgressBar = () => {
  const progressRef = useRef(null)
  const progressFillRef = useRef(null)  

  useEffect(() => {
    gsap.set(progressFillRef.current, { width: "0%" })

    ScrollTrigger.create({
      trigger: document.body,
      start: "top top",
      end: "bottom bottom",
      onUpdate: (self) => {
        const progress = self.progress
        
        // Update width directly
        gsap.set(progressFillRef.current, { width: `${progress * 100}%` })
        
        // Update colors
        let color = "#C54BBC" // default
        if (progress > 0.75) {
          color = "#7E22CE"
        } else if (progress > 0.5) {
          color = "#f77cf7ff"
        } else if (progress > 0.10) {
          color = "#B53389"
        }
        
        gsap.set(progressFillRef.current, { backgroundColor: color })
      }
    })

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => {
        if (trigger.vars.trigger === document.body) {
          trigger.kill()
        } 
      })
    }
  }, [])

  return (
    <div 
      ref={progressRef}
      className="fixed top-0 left-0 w-full h-[5px] bg-gray-800 z-50">
        <div
            ref={progressFillRef}
            className="h-full bg-[#A1045a]"
        />
    </div>
  )
}

export default ProgressBar