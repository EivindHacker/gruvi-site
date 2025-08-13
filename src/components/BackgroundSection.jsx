import { motion } from "motion/react"
import crowd from "../../public/GRUVI_BG.png"

const BackgroundSection = ({ isLoading, showLaserShow, showWhiteFade }) => {
  return (
    <>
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
    </>
  )
}

export default BackgroundSection
