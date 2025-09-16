import { useRef, useEffect } from "react";
import { gsap } from "gsap";

const CustomCursor = () => {
   // Refs for Cursor Elements//
   const cursorRef = useRef(null);
   const cursorBorderRef = useRef(null);

   // hide cursor on mobile layout//
    const isMobileScreen = typeof window !== "undefined"  
    && window.matchMedia("(max-width: 768px)").matches

    if(isMobileScreen){
      return null
    }

  useEffect(() => {
    // Grab Cursor elements  using react Refs//
    const cursor = cursorRef.current
    const cursorBorder = cursorBorderRef.current

    // Setting initial position of cursor using gsap//
    gsap.set([ cursor, cursorBorder],{
      xPercent: -50,
      yPercent: -50,
    })

    // Setting variables that controls cursor animation with different speeds//
    const xTo = gsap.quickTo(cursor, "x", { 
      duration:0.2,
      ease: "power3.out"
    })

    const yTo = gsap.quickTo(cursor, "y", { 
      duration:0.2,
      ease: "power3.out"
    })

   const xToBorder = gsap.quickTo(cursorBorder, "x", {
    duration: 0.5,
    ease: "power.out"
   })


   const yToBorder = gsap.quickTo(cursorBorder, "y", {
    duration: 0.5,
    ease: "power3.out"
   })

   // Now hook cursor to real mouse//
   const handleMouseMovement = (e) => {
    xTo(e.clientX)
    yTo(e.clientY)
    xToBorder(e.clientX)
    yToBorder(e.clientY)
   }

  // Make browser run function when mouse moves using mouse move listener// 
  window.addEventListener("mousemove", handleMouseMovement)

  // Add click animation //
   document.addEventListener("mousedown", ()=> {
    gsap.to([cursor,cursorBorder], {
      scale: 0.6,
      duration: 0.2,
    })
   } )


   document.addEventListener("mouseup", ()=> {
    gsap.to([cursor,cursorBorder], {
      scale: 1,
      duration: 0.2,
    })
   } )


  }, [])

  return (
    <>
    {/* Building the visual part of custom cursor */}
    <div 
      ref={cursorRef}
      className="fixed top-0 left-0 w-[20px] h-[20px] bg-white rounded-full
      pointer-events-none z-[999] mix-blend-difference"
    />
    <div 
    ref={cursorBorderRef}
    className="fixed top-0 left-0 w-[40px] h-[40px] border rounded-full border-white
    pointer-events-none z-[999] mix-blend-difference opacity-50"
    />
    </>
  )
}

export default CustomCursor