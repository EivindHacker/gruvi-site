import { motion } from "motion/react"
import cd from "../../public/cd.png"
import crowd from "../../public/GRUVI_BG.png"
import HeroSection from "./HeroSection"

const LoadingSequence = ({ isLoading, showLaserShow, showWhiteFade }) => {
  return (
    <>
      {/* CD and Logo Section - Takes up space in document flow */}
      <div className='relative w-full h-[50dvh] mx-auto'>
        {/* CD - only show during loading and laser show */}
        {(isLoading || showLaserShow) && (
          <img src={cd} className='w-full absolute animate-spin top-0 left-0' style={{animationDuration: "4s"}} />
        )}
        
        {/* Crowd - only show after loading */}
        {!isLoading && !showLaserShow && !showWhiteFade && (
          <motion.div 
            className='from-black to-transparent'
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.0, ease: "easeOut" }}
          >
            <img src={crowd} />
          </motion.div>
        )}
        
        {isLoading ? (
          <div className='absolute inset-0 flex items-center justify-center'>
            <motion.p 
              className='text-white text-xl font-semibold mt-[75dvh]'
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              Laster inn russelåter...
            </motion.p>
          </div>
        ) : showLaserShow ? (
          <div className='absolute inset-0 flex flex-col items-center justify-center'>
            <div className="laser-loading">
              <div className="laser-bar"></div>
              <div className="laser-bar"></div>
              <div className="laser-bar"></div>
              <div className="laser-bar"></div>
              <div className="laser-bar"></div>
              <div className="laser-bar"></div>
              <div className="laser-bar"></div>
              <div className="laser-bar"></div>
            </div>
          </div>
        ) : (
          <div></div>
        )}
      </div>

      {/* Hero Section - In normal document flow after crowd image */}
      {!isLoading && !showLaserShow && !showWhiteFade && (
        <motion.div 
          className='p-8 text-white -mt-40 relative z-10'
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <div className='max-w-4xl mx-auto'>
            <HeroSection />
          </div>
        </motion.div>
      )}

      {/* White fade overlay for entire screen */}
      {showWhiteFade && (
        <motion.div 
          className='fixed inset-0 bg-white z-50'
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
        />
      )}
    </>
  )
}

export default LoadingSequence
