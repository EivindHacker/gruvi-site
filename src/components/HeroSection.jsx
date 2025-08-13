import { motion } from "motion/react"

const HeroSection = () => {
  return (
    <div >
      <motion.h2 
        className='text-3xl font-bold mb-4 text-white md:text-black'
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.5 }}
      >
        Keen på en jævlig bra russelåt til en rimelig pris?
      </motion.h2>
      <motion.p 
        className='text-lg mb-4 text-white md:text-black'
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.7 }}
      >
        Vi lager budsjett vennlig russelåt i høyeste klasse. Skreddersy sjanger, stil og tema, for å få akkurat den sangen dere drømmer om! Vi kan lage <strong>ALT</strong>
      </motion.p>
    </div>
  )
}

export default HeroSection
