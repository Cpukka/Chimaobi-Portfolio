import { personalInfo } from '../utils/constants'
import FadeInUp from './animations/FadeInUp'
import StaggerContainer from './animations/StaggerContainer'
import StaggerItem from './animations/StaggerItem'

export default function About() {
  return (
    <section id="about" className="py-20 px-4 bg-white dark:bg-gray-900">
      <div className="max-w-6xl mx-auto">
        <FadeInUp>
          <h2 className="text-4xl font-bold text-center text-gray-900 dark:text-white mb-16">About Me</h2>
        </FadeInUp>
        
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <StaggerContainer className="space-y-6">
            <StaggerItem>
              <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">
                Hello! I'm Chimaobi Emmanuel Uboegbu
              </h3>
            </StaggerItem>
            
            <StaggerItem>
              <p className="text-gray-600 dark:text-gray-400 text-lg leading-relaxed">
                {personalInfo.bio}
              </p>
            </StaggerItem>
            
            <StaggerItem>
              <p className="text-gray-600 dark:text-gray-400 text-lg leading-relaxed">
                I specialize in creating robust web applications using modern technologies 
                and analyzing data to drive business decisions. My goal is to build solutions 
                that are not only functional but also provide excellent user experiences.
              </p>
            </StaggerItem>
            
            <StaggerItem>
              <div className="grid grid-cols-2 gap-4 mt-8">
                <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-100 dark:border-blue-800">
                  <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">80+</div>
                  <div className="text-gray-600 dark:text-gray-400">Projects Completed</div>
                </div>
                <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-100 dark:border-blue-800">
                  <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">7+</div>
                  <div className="text-gray-600 dark:text-gray-400">Years Experience</div>
                </div>
              </div>
            </StaggerItem>
          </StaggerContainer>
          
          <FadeInUp delay={0.4}>
            <div className="bg-gradient-to-br from-blue-600 to-blue-800 dark:from-blue-700 dark:to-blue-900 p-8 rounded-2xl text-white shadow-lg">
              <h4 className="text-2xl font-semibold mb-6">Personal Information</h4>
              <div className="space-y-4">
                <div>
                  <span className="font-medium">Name:</span> {personalInfo.name}
                </div>
                <div>
                  <span className="font-medium">Email:</span> {personalInfo.email}
                </div>
                <div>
                  <span className="font-medium">Phone:</span> {personalInfo.phone}
                </div>
                <div>
                  <span className="font-medium">Location:</span> {personalInfo.location}
                </div>
              </div>
              
              <a 
                href="/resume.pdf" 
                download
                className="inline-block mt-8 bg-white text-blue-600 px-6 py-3 rounded-lg font-medium hover:bg-gray-100 transition duration-300 shadow-md"
              >
                Download Resume
              </a>
            </div>
          </FadeInUp>
        </div>
      </div>
    </section>
  )
}