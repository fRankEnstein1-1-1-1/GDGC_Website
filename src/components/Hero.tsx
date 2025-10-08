import { Button } from '@/components/ui/button'
import { MoveRightIcon } from 'lucide-react'

export default function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      <div className="relative z-10 text-center space-y-8 p-8 ">
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-gray-900 dark:text-white">
          Welcome to GDGC
        </h1>
        <p className="text-xl md:text-2xl max-w-2xl mx-auto text-gray-700 dark:text-gray-300">
          Empowering developers, fostering innovation, and building a vibrant tech community.
        </p>
        <Button asChild>
          <a href="#about">Learn More <MoveRightIcon/></a>
        </Button>
      </div>
    </section>
    )
    
}

