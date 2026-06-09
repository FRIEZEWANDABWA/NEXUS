import { useState } from 'react'
import { Menu, X, Sun, Moon, Phone } from 'lucide-react'
import Link from 'next/link'
import { useTheme } from '../contexts/ThemeContext'
import { motion, AnimatePresence } from 'framer-motion'

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const { theme, toggleTheme } = useTheme()

  return (
    <>
      <header className="bg-white/80 dark:bg-primary-900/80 backdrop-blur-md shadow-sm dark:shadow-lg fixed w-full top-0 z-50 transition-colors duration-300 border-b border-gray-200 dark:border-primary-800/50">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 md:h-20">
            <Link href="/" className="flex items-center">
              <div className="ml-2 md:ml-4">
                <h1 className="text-lg md:text-2xl lg:text-3xl font-bold font-['Sora'] text-accent-500 transition-colors">NEXUS SMART PACK LTD</h1>
              </div>
            </Link>
          
          <div className="hidden md:flex items-center space-x-4 lg:space-x-6">
            <div className="flex items-baseline space-x-4 lg:space-x-6">
              <Link href="/" className="text-gray-900 dark:text-white hover:text-accent-500 px-2 lg:px-3 py-2 text-sm font-medium transition-colors relative group">
                Home
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-accent-500 transition-all group-hover:w-full"></span>
              </Link>
              <Link href="/about" className="text-gray-900 dark:text-white hover:text-accent-500 px-2 lg:px-3 py-2 text-sm font-medium transition-colors relative group">
                About
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-accent-500 transition-all group-hover:w-full"></span>
              </Link>
              <Link href="/services" className="text-gray-900 dark:text-white hover:text-accent-500 px-2 lg:px-3 py-2 text-sm font-medium transition-colors relative group">
                Services
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-accent-500 transition-all group-hover:w-full"></span>
              </Link>
              <Link href="/portfolio" className="text-gray-900 dark:text-white hover:text-accent-500 px-2 lg:px-3 py-2 text-sm font-medium transition-colors relative group">
                Portfolio
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-accent-500 transition-all group-hover:w-full"></span>
              </Link>
              <Link href="/blog" className="text-gray-900 dark:text-white hover:text-accent-500 px-2 lg:px-3 py-2 text-sm font-medium transition-colors relative group">
                Blog
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-accent-500 transition-all group-hover:w-full"></span>
              </Link>
              <Link href="/contact" className="bg-accent-500 text-white dark:bg-secondary-500 dark:text-primary-900 px-4 py-2 rounded-lg text-sm font-medium hover:bg-accent-600 dark:hover:bg-secondary-600 transition-all duration-300 hover:-translate-y-0.5 shadow-md">Get a Quote</Link>
            </div>
            <button
              onClick={toggleTheme}
              className="text-gray-700 dark:text-gray-200 hover:text-accent-500 dark:hover:text-accent-400 p-2 rounded-lg transition-colors"
              aria-label="Toggle theme"
            >
              {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
            </button>
          </div>
          
          <div className="md:hidden flex items-center space-x-1">
            <button
              onClick={toggleTheme}
              className="text-gray-700 dark:text-gray-200 hover:text-accent-500 dark:hover:text-accent-400 p-2 rounded-lg transition-colors"
              aria-label="Toggle theme"
            >
              {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-700 dark:text-gray-200 hover:text-accent-500 dark:hover:text-accent-400 p-2 rounded-lg transition-colors"
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
        
        <AnimatePresence>
          {isOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
              className="md:hidden fixed inset-x-0 top-[64px] md:top-[80px] bg-white/95 dark:bg-primary-900/95 backdrop-blur-xl border-b border-gray-200 dark:border-primary-800 z-40 overflow-hidden"
            >
              <div className="px-4 py-6 space-y-4 flex flex-col items-center">
                <Link href="/" onClick={() => setIsOpen(false)} className="block text-gray-900 dark:text-white hover:text-accent-500 text-xl font-medium transition-colors">Home</Link>
                <Link href="/about" onClick={() => setIsOpen(false)} className="block text-gray-900 dark:text-white hover:text-accent-500 text-xl font-medium transition-colors">About</Link>
                <Link href="/services" onClick={() => setIsOpen(false)} className="block text-gray-900 dark:text-white hover:text-accent-500 text-xl font-medium transition-colors">Services</Link>
                <Link href="/portfolio" onClick={() => setIsOpen(false)} className="block text-gray-900 dark:text-white hover:text-accent-500 text-xl font-medium transition-colors">Portfolio</Link>
                <Link href="/blog" onClick={() => setIsOpen(false)} className="block text-gray-900 dark:text-white hover:text-accent-500 text-xl font-medium transition-colors">Blog</Link>
                <Link href="/contact" onClick={() => setIsOpen(false)} className="bg-accent-500 text-white dark:bg-secondary-500 dark:text-primary-900 px-8 py-3 text-xl font-medium rounded-xl mt-4 text-center hover:bg-accent-600 dark:hover:bg-secondary-600 transition-all shadow-md w-full max-w-xs">Get a Quote</Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
    
    {/* WhatsApp Floating Button */}
    <a href="https://wa.me/254700000000" target="_blank" rel="noopener noreferrer" className="fixed bottom-6 right-6 bg-[#25D366] text-white p-4 rounded-full shadow-lg hover:bg-green-600 transition-colors z-50 flex items-center justify-center">
      <Phone size={28} />
    </a>
    </>
  )
}