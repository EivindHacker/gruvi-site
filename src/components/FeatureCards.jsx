import { motion } from "motion/react"

const FeatureCards = () => {
  return (
    <motion.div 
      className='grid grid-cols-1 md:grid-cols-2 gap-6'
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.9 }}
    >
      <motion.div 
        className='bg-white/10 backdrop-blur-sm rounded-lg p-6'
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: 1.1 }}
      >
        <h3 className='text-xl font-semibold mb-2'>🎵 Profesjonell produksjon</h3>
        <p>Vi bruker toppmoderne utstyr og erfarne produsenter</p>
      </motion.div>
      <motion.div 
        className='bg-white/10 backdrop-blur-sm rounded-lg p-6'
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: 1.3 }}
      >
        <h3 className='text-xl font-semibold mb-2'>🎉 Skreddersydd musikk</h3>
        <p>Hver låt tilpasses din russegruppe og dine ønsker</p>
      </motion.div>
    </motion.div>
  )
}

export default FeatureCards
