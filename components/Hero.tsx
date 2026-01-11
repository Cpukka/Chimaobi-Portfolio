'use client'

import { personalInfo, socialLinks } from '../utils/constants'
import FadeInUp from './animations/FadeInUp'
import FadeInRight from './animations/FadeInRight'

export default function Hero() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section id="home" className="min-h-screen flex items-center pt-16 bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      <div className="max-w-6xl mx-auto w-full px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-left">
            <FadeInUp>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6">
                Hi, I'm <span className="text-blue-600 dark:text-blue-400">Chimaobi</span>
              </h1>
            </FadeInUp>
            
            <FadeInUp delay={0.2}>
              <h2 className="text-xl sm:text-2xl md:text-3xl text-gray-700 dark:text-gray-300 mb-6">
                {personalInfo.title}
              </h2>
            </FadeInUp>
            
            <FadeInUp delay={0.3}>
              <p className="text-lg text-gray-600 dark:text-gray-400 mb-8 max-w-lg mx-auto lg:mx-0 leading-relaxed">
                {personalInfo.about}
              </p>
            </FadeInUp>
            
            <FadeInUp delay={0.4}>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-8">
                <button 
                  onClick={() => scrollToSection('projects')}
                  className="bg-blue-600 hover:bg-blue-700 dark:bg-blue-700 dark:hover:bg-blue-600 text-white font-bold py-4 px-8 rounded-lg transition duration-300 shadow-lg hover:shadow-xl"
                >
                  View My Work
                </button>
                <button 
                  onClick={() => scrollToSection('contact')}
                  className="border-2 border-blue-600 dark:border-blue-400 text-blue-600 dark:text-blue-400 hover:bg-blue-600 dark:hover:bg-blue-400 hover:text-white font-bold py-4 px-8 rounded-lg transition duration-300"
                >
                  Get In Touch
                </button>
              </div>
            </FadeInUp>

            <FadeInUp delay={0.5}>
              <div className="flex justify-center lg:justify-start space-x-6">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition duration-300 text-2xl hover:scale-110"
                    title={social.name}
                  >
                    <social.icon />
                  </a>
                ))}
              </div>
            </FadeInUp>
          </div>
          
          <FadeInRight delay={0.3}>
            <div className="relative">
              <div className="w-64 h-64 sm:w-80 sm:h-80 mx-auto bg-gradient-to-r from-blue-500 to-blue-700 dark:from-blue-600 dark:to-blue-800 rounded-full flex items-center justify-center p-2 shadow-2xl">
                <div className="w-full h-full bg-white dark:bg-gray-800 rounded-full flex items-center justify-center overflow-hidden">
                   <img 
          src="/images/profile.jpg" 
          alt="Chimaobi" 
          className="w-full h-full object-cover rounded-full"
        />
                </div>
              </div>
            </div>
          </FadeInRight>
        </div>
      </div>
    </section>
  )
}