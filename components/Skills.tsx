import { skills } from '../utils/constants'
import FadeInUp from './animations/FadeInUp'
import StaggerContainer from './animations/StaggerContainer'
import StaggerItem from './animations/StaggerItem'

interface SkillCategoryProps {
  title: string;
  skillList: string[];
  delay?: number;
}

const SkillCategory = ({ title, skillList, delay = 0 }: SkillCategoryProps) => (
  <FadeInUp delay={delay}>
    <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
      <h4 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">{title}</h4>
      <div className="flex flex-wrap gap-2">
        {skillList.map((skill, index) => (
          <span
            key={index}
            className="bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 px-3 py-1 rounded-full text-sm font-medium border border-blue-200 dark:border-blue-700"
          >
            {skill}
          </span>
        ))}
      </div>
    </div>
  </FadeInUp>
)

export default function Skills() {
  return (
    <section id="skills" className="py-20 px-4 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-6xl mx-auto">
        <FadeInUp>
          <h2 className="text-4xl font-bold text-center text-gray-900 dark:text-white mb-16">Skills & Technologies</h2>
        </FadeInUp>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <SkillCategory title="Frontend" skillList={skills.frontend} delay={0.1} />
          <SkillCategory title="Backend" skillList={skills.backend} delay={0.2} />
          <SkillCategory title="Data Analysis" skillList={skills.dataAnalysis} delay={0.3} />
          <SkillCategory title="Tools" skillList={skills.tools} delay={0.4} />
        </div>
        
        <FadeInUp delay={0.5}>
          <div className="mt-12 text-center">
            <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-8">What I Bring to the Table</h3>
            <StaggerContainer className="grid md:grid-cols-3 gap-8">
              <StaggerItem>
                <div className="text-center p-6 bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
                  <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-white text-2xl">💻</span>
                  </div>
                  <h4 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">Full Stack Development</h4>
                  <p className="text-gray-600 dark:text-gray-400">
                    Building scalable web applications from frontend to backend
                  </p>
                </div>
              </StaggerItem>
              
              <StaggerItem>
                <div className="text-center p-6 bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
                  <div className="w-16 h-16 bg-blue-700 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-white text-2xl">📊</span>
                  </div>
                  <h4 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">Data Analysis</h4>
                  <p className="text-gray-600 dark:text-gray-400">
                    Transforming raw data into actionable insights and visualizations
                  </p>
                </div>
              </StaggerItem>
              
              <StaggerItem>
                <div className="text-center p-6 bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
                  <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-white text-2xl">🚀</span>
                  </div>
                  <h4 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">Problem Solving</h4>
                  <p className="text-gray-600 dark:text-gray-400">
                    Creative solutions for complex technical challenges
                  </p>
                </div>
              </StaggerItem>
            </StaggerContainer>
          </div>
        </FadeInUp>
      </div>
    </section>
  )
}