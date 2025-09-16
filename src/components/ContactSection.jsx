import { useRef, useEffect, useState} from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { motion, AnimatePresence } from "framer-motion"
import { FiX } from "react-icons/fi"

const ContactSection = () => {
 const [ contactFormOpen, setcontactFormOpen] = useState(false);
 const openContactForm = () => setcontactFormOpen(true) // helper 
 const closeContactForm = () => setcontactFormOpen(false)// helper

 const circleRef = useRef(null)
 const sectionRef = useRef(null)
 const initialTextRef = useRef(null)
 const finalTextRef = useRef(null)

 useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)

    // making sure all scrolltrigger instances are proplelly disposed //
    const cleanUp = () => {
        ScrollTrigger.getAll().forEach((st) =>{
            if (st.vars.trigger === sectionRef.current){
                st.kill(true)
            }
        } )
    }
    // clean up any existing scrollatarigger for memory efficient //
    cleanUp() // call the helper function //

    // now set initial state //
    gsap.install(circleRef.current, {
        scale:1,
        backgroundColor: "#f1f3f4 "
    })
    gsap.set(initialTextRef.current, {
        opacity:1,
        
    })
    gsap.set(finalTextRef.current, {
        opacity: 0,
    })

    // create the main timeline now //
    const tl = gsap.timeline({
        scrollTrigger:{
        trigger: sectionRef.current,
        start: " top top ",
        end: "+=200%",
        pin: true,
        scrub: 0.5,
        anticipatePin: 1,
        fastScrollEnd: true,
        preventOverlaps: true,
        invalidateOnRefresh: true,
        },
    })

    // initial scroll zoom/scale animation //
    tl.to(
        circleRef.current,
        {
            scale: 5,
            backgroundColor: "#9333EA",
            ease: "power1.inOut",
            duration: 0.5,
        },
        0,
    )
    // fade out initial text animation duration //
    tl.to(
        initialTextRef.current,
        {
            opacity:0,
            scale: 5,
            ease: "power1.Out",
            duration: 0.2,
        },
        0.1,

    )

    // second half of scroll circle journey 50% -100% //

    tl.to(
        circleRef.current,
        {
            scale: 17,
            ease: "power2.inOut",
            duration: 0.5,
            backgroundColor: "#E9D5FF",
            boxShadow: " 0 0 50px 20px rbg(233, 213, 255, 0.3)",
        },
        0.5,

    )

    // fading final text during second half journey //
  
    tl.to(
        finalTextRef.current,
        {
            opacity:1,
            ease: "power2.in",
            duration: 0.2,
        },
        0.7,

    )
    // return clenUp function //
    return cleanUp
    
 }, [])

  return (
    <section
    ref={sectionRef}
    className="flex items-center justify-center bg-black relative"
    style={{overscrollBehavior: "none"}}>
        {/** Simple Circle minimal nexting  */}
        <div 
        ref={circleRef}
        className="w-24 sm:w-28 md:w-32 h-24 sm:h-28 md:h-32 rounded-full
        flex items-center justify-center relative transition-shadow
        duration-1000 shadow-violet-300/50 shadow-lg bg-gradient-to-r
        from-violet-400 to-pink-200">
            <p
             ref={initialTextRef}
             className="text-black font-bold text-base sm:text-lg md:text-xl
             absolute inset-0 flex items-center text-center"
            >SCROLL DOWN!</p>

            <div
            ref={finalTextRef}
             className="text-center relative flex flex-col items-center justify-center
             opacity-0">
                <h1 className="text-black md:w-[10rem] w-[20rem] lg:scale-[0.4]
                sm:scale-[0.25] scale-[0.07] md:scale-[0.35] md:font-bold text-sm sm:text-base
                leading-none mb-5">
                    Take a step into the Future with CoCoNuT
                </h1>
                <p className=" text-black lg:w-[40rem] w-[20rem] absolute sm:mt-3 mt-1
                 pt-[6rem] md:scale-[0.1] scale-[0.068]">
                    Full Stack developer specilized in crafting mordern, robust ,
                    responsive interfaces for web, mobile applications and backend
                     structure using python, node.js, react, flutter/dart, tailswind css 
                     , an advanced UI animation and backend techniques. Focused  not 
                     only clean code and front-end but also Scalable backend logics coupled
                     with pixel perfect design that stands out.
                </p>
                <button
                onClick={openContactForm}
                 className="px-10 py-2 rounded-xl bg-black hover:bg-white hover:text-black
                transition-all duration-500 scale-[0.1] absolute sm:mt-10 mt-10 text-nowrap">
                    Contact Me
                </button>
            </div>

        </div>


        {/* Contact Form  */}
        <AnimatePresence>
            {contactFormOpen && (
                <motion.div 
                initial = {{ opacity: 0,}}
                animate ={{opacity:1,}}
                exit={{ opacity: 0}}
                transition={{ duration:0.5}}
                className="fixed inset-0 bg-black/50 background-blur-sm
                z-50 flex items-center justify-center p-4"
                >
                    < motion.div 
                    initial= {{ scale:0.8, opacity:0, y:30}}
                    animate ={{scale:1, opacity:1 , y:0}}
                    exit={{scale:0.8, opacity:0, y:30}}
                    transition={{
                        type: "spring",
                        damping: 30,
                        stiffness:200,
                        duration:0.8
                    }}
                    className=" bg-white dark:bg-gray-800 rounded-xl
                    shadow=xl w-full max-w-md p-6">
                        <div className=" flex justify-between items-center mb-4">
                            <h1 className="text-2xl font-bold text-gray-300
                            ">Contact Me</h1>
                            <button onClick={closeContactForm}>
                            < FiX className="w-5 h-5 text-gray-300 font-extrabold" /> 
                            </button> 
                        </div>

                {/* Input Field For Contact Form  */}
                <form className="space-y-4">
                    <div className="">
                        <label htmlFor="name" className="block text-sm font-medium 
                        text-grey-300 mb-1"
                        > name </label>
                        <input
                        type="text" 
                        id="name"
                        placeholder="Your Name"
                        className="w-full px-4 py-2 border boredr-gray-600 rounded-lg
                        focus:ring-2 focus:ring-violet-500 focus:border-violet-500 bg-gray-700"
                        ></input>
                    </div>

                    <div className="">
                        <label htmlFor="email" className="block text-sm font-medium 
                        text-grey-300 mb-1"
                        > Email </label>
                        <input
                        type="email" 
                        id="email"
                        placeholder="Your Email"
                        className="w-full px-4 py-2 border boredr-gray-600 rounded-lg
                        focus:ring-2 focus:ring-violet-500 focus:border-violet-500 bg-gray-700"
                        ></input>
                    </div>

                    <div className="">
                        <label htmlFor="message" className="block text-sm font-medium 
                        text-grey-300 mb-1"
                        > Message </label>
                        <textarea
                        rows="4"
                        id="message"
                        placeholder="How can we help you 📝"
                        className="w-full px-4 py-2 border boredr-gray-600 rounded-lg
                        focus:ring-2 focus:ring-violet-500 focus:border-violet-500 bg-gray-700"
                        ></textarea>
                    </div>
                    <motion.button 
                    type="submit"
                    whileHover={{ scale:1.03}}
                    whileTap={{scale: 0.97}}
                    className="w-full px-4 py-2 bg-gradient-to-r
                from-violet-600 to-violet-400 rounded-lg hover:from-violet-700
                hover:to-purple-700 transition-all duration-300 shadow-md
                hover:shadow-lg hover:shadow-violet-600/50">
                    Send Message
                    </motion.button>
                </form>

                </motion.div>
                </motion.div>
            )}
        </AnimatePresence>

    </section>
  )
}

export default ContactSection