import { ThemeProvider } from '@/components/theme-provider'
import './globals.css'


export const metadata = {
  title: 'GDGC - Google Developer Group Community',
  description: 'Empowering developers, fostering innovation, and building a vibrant tech community.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider defaultTheme="dark">
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}

