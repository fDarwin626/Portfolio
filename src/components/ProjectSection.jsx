import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SlShareAlt } from "react-icons/sl";

const ProjectSection = () => {
    const sectionRef = useRef(null)
    const titleRef = useRef(null)
    const titleLineRef = useRef(null)
    const triggerRef = useRef(null)
    const horizontalRef = useRef(null)

// looping throught list of projects //
    const projectsImage = [
        {
          id: 1,
          title: "portfolio website" ,
          imageSrc: "src/assets/images/project1.png" 
        },

        {
          id: 2,
          title: "Chat App" ,
          imageSrc: "src/assets/images/project4.png" 
        },
        {
          id: 3,
          title: "Interactive landing page" ,
          imageSrc: "src/assets/images/project-2.png" 
        },
        {
          id: 4,
          title: "e-commerce website" ,
          imageSrc: "src/assets/images/project3.png" 
        }
        
    ]

    useEffect(() => {
        gsap.registerPlugin(ScrollTrigger)

        // title animation //
        gsap.fromTo(
            titleRef.current,
            { 
                y:100,
                opacity:0,
            },
            {
                y: 0,
                opacity: 1,
                duration:1.2,
                ease: "power3.out",
                scrollTrigger:{
                    trigger: sectionRef.current,
                    start: "top 80%",
                    toggleActions: "play none none reverse"
                }
            }
        )

        // titleLine Animation //
        gsap.fromTo(
            titleLineRef.current,
            { 
                width: "0%",
                opacity:0,
            },
            {
                width: "100%",
                opacity: 1,
                duration:1.5,
                ease: "power3.inOut",
                delay: 0.3,
                scrollTrigger:{
                    trigger: sectionRef.current,
                    start: "top 80%",
                    toggleActions: "play none none reverse"
                }
            }
        )
      // section entrance animation //
        gsap.fromTo(
          triggerRef.current, 
          {
            y: 100,
            rotationX: 20,
            opacity:0,
          } ,
          {
            y:0,
            rotationX: 0,
            opacity:1,
            duration:1,
            ease: 'power2.out',
            delay: 0.2,
            scrollTrigger:{
                trigger: sectionRef.current,
                start: "top 70%",
                toggleActions: "play none none reverse",
            }

          }
        )

        // parallax effect animation //
        gsap.fromTo(
            sectionRef.current,
            {
                backgroundPosition: "50% 0%",
            },
            {
                backgroundPosition: "50% 100%",
                ease: "none",
                scrollTrigger:{
                trigger: sectionRef.current,
                start: "top bottom",
                end: "buttom top",
                scrub: true,
            }

            },          
        )

        // core horizontal animation - FIXED VERSION//
        const horizontalScroll = gsap.to(".panel",{
            xPercent: -100 * (projectsImage.length -0), // Fixed: -1 to show last panel properly
            ease: "none",
            scrollTrigger:{
                trigger: sectionRef.current,
                start: "center center", // Start when section center hits viewport center
                end: () => `+=${horizontalRef.current.offsetWidth * 1}`, // More scroll distance
                pin: true,
                scrub: 2, // Smoother scrolling
                anticipatePin: 1,
                invalidateOnRefresh: true,
                // Removed snap to give user full control
            }
        })

        // Project Image animation //
        const panels = gsap.utils.toArray(".panel")
        panels.forEach((panel, i) => {
           const image = panel.querySelector(".project-image")
           const imageTitle = panel.querySelector(".project-title")

           const tl = gsap.timeline(
            {
              scrollTrigger:{
                trigger: panel,
                containerAnimation: horizontalScroll,
                start: "left 80%", // Start earlier when panel is 80% in view
                end: "right 20%",  // End later when panel is still 20% in view
                scrub: 1, // Faster, more responsive animations
                toggleActions: "play none none reverse"
              }  
            }
           )
           // image scroll Animation //
           tl.fromTo(image, { 
               scale: 0.9, 
               rotate: -5,
               opacity: 0.8
           },{
               scale: 1,
               rotate: 0,
               opacity: 1,
               duration: 0.8,
               ease: "power2.out"
           })
           // if title exist in the panel //
           if(imageTitle){
             tl.fromTo(imageTitle, {
                 y: 20,
                 opacity: 0,
                 scale: 0.9
             }, { 
                 y: 0, 
                 opacity: 1,
                 scale: 1,
                 duration: 0.6,
                 ease: "power2.out"
             }, 0.1) // Start title animation almost immediately with image
           }
        })


    }, [projectsImage.length])


  return (
    <section 
    ref={sectionRef}
    id="horizontal-section"
    className="relative py-20 bg-[#faf9f6] overflow-hidden"
    >
        {/** Section Title */}
        <div className="container mx-auto px-4 mb-16 relative z-10">
        <h2 ref={titleRef}
        className=" text-4xl md:text-5xl lg:text-6xl font-bold
        text-black text-center mb-4 opacity-0">
            My Projects
        </h2>
         <div ref={titleLineRef}
         className="w-0 h-1 bg-gradient-to-r from-purple-500 
         to-pink-500 mx-auto opacity-0">
         </div>
        </div>


        {/** Horizontal scroll area*/}
        <div 
        ref={triggerRef}
        className="overflow-hidden opacity-0">
            <div
            ref={horizontalRef} 
            className="horizontal-section flex md:w-[400%] w-[420%]"
            >
                {projectsImage.map((project, index) =>(
                    <div 
                    key={project.id}
                    className="panel relative flex items-center justify-center w-full h-screen"
                    >
                        <div className="relative w-full h-full flex flex-col
                        items-center justify-center p-4 sm:p-8 md:p-12 gap-4">
                           <img className="project-image max-w-[80%] max-h-[60%]
                           rounded-2xl object-cover shadow-2xl"
                           src={project.imageSrc} alt={`${project.title} project`} />
                        
                           <h2 className="project-title flex items-center gap-3
                           md:text-2xl text-lg md:font-bold text-black z-50
                           text-center hover:text-purple-600 transition-colors
                           duration-300 cursor-pointer opacity-0">
                               {project.title} <SlShareAlt/>
                           </h2>
                        </div>
                    </div>
                ) )}
            </div>
        </div>

    </section>
  )
}

export default ProjectSection