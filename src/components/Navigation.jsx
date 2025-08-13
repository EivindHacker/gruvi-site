import { motion } from "motion/react"
import { useState, useEffect } from "react"

const Navigation = () => {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY
      setScrolled(scrollPosition > 100)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    })
  }

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    if (element) {
      const navbarHeight = 64 // Approximate height of the navbar (py-4 + text height)
      const elementPosition = element.getBoundingClientRect().top + window.pageYOffset
      const offsetPosition = elementPosition - navbarHeight
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      })
    }
  }

  return (
    <motion.nav 
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled ? 'bg-black/20 backdrop-blur-sm' : 'bg-transparent'
      }`}
      initial={{ opacity: 0}}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 1.0 }}
    >
      <div className='max-w-4xl mx-auto px-12 py-4'>
        <div className='flex items-center justify-between'>
          <button 
            onClick={() => scrollToSection('musikk')}
            className={`text-sm font-light transition-all duration-300 hover:underline ${
              scrolled 
                ? 'text-white' 
                : 'text-black/50 md:text-gray-600 lg:text-black/50'
            }`}
          >
            Musikk
          </button>
          
          <button 
            onClick={scrollToTop}
            className={`text-sm font-bold tracking-wider transition-all duration-300 hover:underline ${
              scrolled ? 'text-white' : 'text-black/50 md:text-gray-600 lg:text-black/50'
            }`}
          >
            GRUVI
          </button>
          
          <button 
            onClick={() => scrollToSection('kontakt')}
            className={`text-sm font-light transition-all duration-300 hover:underline ${
              scrolled 
                ? 'text-white' 
                : 'text-black/50 md:text-gray-600 lg:text-black/50'
            }`}
          >
            Kontakt
          </button>
        </div>
      </div>
    </motion.nav>
  )
}

export default Navigation
