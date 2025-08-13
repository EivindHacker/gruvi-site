import { motion } from "motion/react"
import EmailForm from "./EmailForm"
import FeatureCards from "./FeatureCards"
import ReleasedTracks from "./ReleasedTracks"

const MainContent = ({ isLoading, showLaserShow, showWhiteFade, releasedTracks }) => {
  return (
    <>
      {/* Content Section - Positioned below the CD/Logo section */}
      {!isLoading && !showLaserShow && !showWhiteFade && (
        <motion.div 
          className='p-8 text-white -mt-10 pt-20'
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <div className='max-w-4xl mx-auto'>
            <div id="kontakt">
              <EmailForm />
            </div>
            <FeatureCards />
            <div id="musikk">
              <ReleasedTracks tracks={releasedTracks} />
            </div>
          </div>
        </motion.div>
      )}
    </>
  )
}

export default MainContent
