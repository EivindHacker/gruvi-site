import { motion } from "motion/react"

const ReleasedTracks = ({ tracks }) => {
  return (
    <motion.div
      className='mt-12'
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 1.5 }}
    >
      <h3 className='text-2xl font-bold mb-6 text-center'>🎶 Våre Utgivelser</h3>
      <div className='grid grid-cols-1 md:grid-cols-2 gap-8'>
        {tracks.map((track, index) => (
          <motion.div
            key={track.key}
            className='bg-white/10 backdrop-blur-sm rounded-lg overflow-hidden hover:bg-white/15 transition-all duration-300'
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.7 + (index * 0.2) }}
          >
            <div className='aspect-square relative overflow-hidden'>
              <img 
                src={`/${track.key}.png`} 
                alt={track.title}
                className='w-full h-full object-cover hover:scale-105 transition-transform duration-300'
              />
            </div>
            <div className='p-6'>
              <h4 className='text-xl font-semibold mb-2'>{track.title}</h4>
              <p className='text-gray-300 mb-3'>
                ft. {track.featuredArtists.join(', ')}
              </p>
              <a 
                href={track.link}
                target="_blank"
                rel="noopener noreferrer"
                className='inline-block bg-white text-black px-4 py-2 rounded-lg font-semibold hover:bg-gray-200 transition-colors duration-200'
              >
                🎧 Hør låten
              </a>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}

export default ReleasedTracks
