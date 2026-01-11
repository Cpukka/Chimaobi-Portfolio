import { personalInfo, socialLinks } from '../utils/constants'

export default function Footer() {
  return (
    <footer className="bg-gray-900 dark:bg-gray-950 text-white py-12">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 items-center">
          <div>
            <div className="text-2xl font-bold mb-4 text-white">{personalInfo.name}</div>
            <p className="text-gray-400">
              Full Stack Developer & Data Analyst
            </p>
          </div>
          
          <div className="flex justify-center space-x-6">
            {socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition duration-300 font-medium"
              >
                {social.name}
              </a>
            ))}
          </div>
          
          <div className="text-right">
            <p className="text-gray-400">
              &copy; {new Date().getFullYear()} {personalInfo.name}. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}