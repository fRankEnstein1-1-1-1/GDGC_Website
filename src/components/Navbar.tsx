import { useState } from 'react'
import { Moon, Sun, Menu, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useTheme } from './theme-provider'
import { Link } from 'react-router-dom'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"

export default function Navbar() {
  const { setTheme } = useTheme()
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="fixed top-0 w-full z-10 bg-white dark:bg-gray-800 bg-opacity-50 dark:bg-opacity-50  backdrop-blur-xl">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className='flex items-center'>
            <img className='w-14 h-14 object-fit' src='\nav-logo.png'></img>
            <div className="flex flex-col ms-2">            
              <Link to="/" className="text-xl font-bold text-gray-900 dark:text-white">
                <span className="block sm:hidden">GDGC</span>
                <span className="hidden sm:block">Google Developer Group on Campus</span>
              </Link>
              
              <div className="text-sm text-gray-700 dark:text-gray-300">
                <span className="block sm:hidden">DBIT</span>
                <span className="hidden sm:block">Don Bosco Institute of Technology</span>
              </div>
            </div>
          </div>
          <div className="hidden md:flex items-center justify-self-end space-x-4">
            <Link to="/" className="text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white">
              Home
            </Link>
            <Link to="/events" className="text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white">
              Events
            </Link>
            <Link to="/team" className="text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white">
              Team
            </Link>
            <Link to="https://gdgc-cloud-leaderboards.vercel.app/" className="text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white">
              LeaderBoards
            </Link>
            {/* <Link to="/contact" className="text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white">
              Contact
            </Link> */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="translucent" size="icon">
                  <Sun className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
                  <Moon className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
                  <span className="sr-only">Toggle theme</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => setTheme("light")}>
                  Light
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setTheme("dark")}>
                  Dark
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setTheme("system")}>
                  System
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
          <div className="md:hidden">
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button className="me-2" variant="translucent" size="icon">
                    <Sun className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
                    <Moon className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
                    <span className="sr-only">Toggle theme</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem onClick={() => setTheme("light")}>
                    Light
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setTheme("dark")}>
                    Dark
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setTheme("system")}>
                    System
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
              <SheetTrigger asChild>
                <Button variant="translucent" size="icon">
                  {isOpen ? <X className="h-4 w-4" /> : <Menu className="h-6 w-6" />}
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="bg-white dark:bg-gray-800 bg-opacity-50 dark:bg-opacity-10  backdrop-blur-3xl">
                <Link to="/" className="block text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white py-2">
                  Home
                </Link>
                <Link to="/events" className="block text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white py-2">
                  Events
                </Link>
                <Link to="/team" className="block text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white py-2">
                  Team
                </Link>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </nav>
  )
}