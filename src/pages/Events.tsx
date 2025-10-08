import Navbar from '@/components/Navbar'
import Events from '@/components/Events'
import Footer from '@/components/Footer'

export default function EventsPage() {
  return (
    <>
      <Navbar />
      {/* <Bubbles /> */}
      <main className="min-h-screen bg-white dark:bg-gray-900 bg-opacity-30 dark:bg-opacity-10 backdrop-blur-sm relative overflow-hidden">
        <Events />
      </main>
      <Footer />
    </>
  )
}
