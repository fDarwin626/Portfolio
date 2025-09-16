import { FiGithub, FiTwitter, FiLinkedin} from "react-icons/fi"

const FooterSection = () => {
  return (
    <footer className="bg-black text-#f4f6f8  py-16 px-6 mt-40 ">
        <div className="max-w-6xl mx-auto ">
            <div className="flex flex-col md:flex-row md:justify-between items-center
            space-y-6 md:space-y-0">
                <h2 className="text-3xl font-bold bg-gradient-to-r
                from-purple-500 to-purple-200 bg-clip-text text-transparent">
                   CoCoNuTdUmMy 
                </h2>

                <div className="text-center md:text-right">
                    <h3 className="text-xl font-semibold mb-4 text-purple-200">
                        Connect with me
                    </h3>
                    <div className="flex space-x-4 items-center justify-center">
                        <a href="#"
                        className="text-gray-700 hover:text-violet-400 transition-colors">
                            <FiLinkedin className="w-5 h-5"/>
                        </a>

                        <a href="#"
                          className="text-gray-700 hover:text-violet-400 transition-colors"                          >
                            <FiTwitter className="w-5 h-5"/>
                        </a>

                        <a href="#"
                        className="text-gray-700 hover:text-violet-400 transition-colors">
                        <FiGithub className="w-5 h-5"/>
                        </a>

                    </div>
                </div>
            </div>
            <div className="border-t border-gray-700 mt-12 pt-8 flex flex-col
            md:flex-row justify-between items-center">
                <p className="text-gray-500 text-sm">
                    @2025 CoCoNuT Studios. All rights reserved.
                </p>

                <div className="flex space-x-6 mt-4 md:mt-0">
                    <a href="#"
                    className="text-gray-500 hover:text-#fef7f0 text-sm
                    transition-colors">Privacy Policy</a>
                </div>
            </div>
        </div>
    </footer>
  )
}

export default FooterSection