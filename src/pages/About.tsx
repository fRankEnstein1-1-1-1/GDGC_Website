import Navbar from '@/components/Navbar'
import AboutUs from '@/components/AboutUs'
import Footer from '@/components/Footer'

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-white dark:bg-gray-900 bg-opacity-30 dark:bg-opacity-10 backdrop-blur-sm relative overflow-hidden">
        <AboutUs />
      </main>
      <Footer />
    </>
  )
}
