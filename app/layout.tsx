import '../styles/globals.css'
import { personalInfo } from '../utils/constants'
import { Metadata } from 'next'
import ClientLayout from './ClientLayout'


export const metadata: Metadata = {
  title: `${personalInfo.name} - Portfolio`,
  description: personalInfo.about,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `;(function(){try{var s=localStorage.getItem('theme');var sys=window.matchMedia&&window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';var t=s||sys;if(t==='dark')document.documentElement.classList.add('dark');else document.documentElement.classList.remove('dark')}catch(e){} })();`,
          }}
        />
      </head>
      <body className="bg-white dark:bg-gray-900 transition-colors duration-300">
        <ClientLayout>
          {children}
        </ClientLayout>
      </body>
    </html>
  )
}