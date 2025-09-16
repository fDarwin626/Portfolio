import { useRef, useEffect } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

const AboutMe = () => {
  const sectionRef  = useRef(null)
  const titleRef  = useRef(null)
  const introRef  = useRef(null)
  const starsRef  = useRef([])


  useEffect(() => {
   gsap.registerPlugin(ScrollTrigger)   
    // Title Animation //
    gsap.fromTo(
       titleRef.current,
       { y: 100, opacity: 0 }, 
       {
        y: -300,
        opacity: 1,
        duration: 0.8,
        scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 40%",
            toggleActions: "play none none reverse",      
        }
       }
    )
    // intro Animation //
    gsap.fromTo(
      introRef.current,
      { y: 100, opacity: 0, filter: "blur(10px)"},
       {
        y: -400,
        opacity:1,
        filter: "blur(0px)",
        duration: 1.5,
        scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 40%",
            toggleActions: "play none none reverse",      
        }        
       } 
    )
    // stars Animation //
    starsRef.current.forEach((star, index) => {
        const direction = index % 2 === 0 ? 1 : -1
        const speed = 0.5 + Math.random() * 0.5

        gsap.to( star, {
            x: `${direction * (100 + index * 20)}`,
            y: `${direction * -50 + index * 10}`,
            rotate: direction * 360,
            ease: "none",
           scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            ends: " bottom top",
            scrub: speed,
           }        

        })
    })
    return () => {
        ScrollTrigger.getAll().forEach((trigger) => {
            if(trigger.vars.trigger === sectionRef.current){
             trigger.kill()   
            }
        })
    }
  },[])

  const addToStar = (el) => {
    if(el && !starsRef.current.includes(el)){
        starsRef.current.push(el)
    }
  }

  return (
    <section ref={sectionRef}
    className="h-screen relative overflow-hidden bg-gradient-to-b
    from-black  to-[#9a74cf50]">

        <div ref={addToStar}
        className="absolute inset-0 overflow-hidden">
        {/** Stars particule */}
        {[...Array(10)].map((_, i) => (
            <div
             key={`star-${i}`}
             className="absolute rounded-full"
             style={{
                width: `${10 + i * 3}px`,
                height: `${10 + i * 3}px`,
                backgroundColor: "white",
                opacity: 0.2 + Math.random() * 0.4,
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
             }}
            />
        ))}
        </div>

        <div className="container mx-auto px-4 h-full flex flex-col items-center
        justify-center">
            <h1 ref={titleRef} 
            className="text-4xl md:text-6xl font-bold sm:md-16 text-center
            opacity-0">
               About Me 
            </h1>
        </div>

        <div ref={introRef}
        className="absolute lg:bottom-[-20rem] md:bottom-[-10rem] bottom-[-20rem]
        left-0 w-full flex md:flex-row flex-col justify-between lg:px-24 px-5
        items-center opacity-0">
            <h3 className="text-sm md:text-2xl font-bold text-purple-300 z-50 lg:max-w[45rem]
            max-w[27rem] tracking-wider md:mt-20 sm:mt-[-40rem] mt-[-32rem]">
               Hi, I'm Darwin, a Full Stack website and mobile application Developer
               focused on speed and performance. I craft  responsive, user-friendly website
               and mobile application using tools like Python, Flutter/Dart, javascript
               Tailwind css, and react weather it's building  simple  and clean landing pages
               to full scale mobile Applications or websites i got you covered as i have 
               good knowledge  of frontend tools and also backend tools. I'm all about clean
               codes, fast delivery, and seemless user experiences.
            </h3>
            <img  className="lg:h-[40rem] md:h-[25rem] h-[20rem]
             mix-blend-soft-dark brightness-10 opacity-45" 
            src="src\assets\images\down.png" alt="profile-image" />
        </div>
    </section>
  )
}

export default AboutMe