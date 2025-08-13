import './App.css'
import { useState, useEffect } from 'react'
import LoadingSequence from './components/LoadingSequence'
import MainContent from './components/MainContent'
import Navigation from './components/Navigation'

function App() {
  const [isLoading, setIsLoading] = useState(true)
  const [showLaserShow, setShowLaserShow] = useState(false)
  const [showWhiteFade, setShowWhiteFade] = useState(false)

  // Released tracks data
  const releasedTracks = [
    {
      key: 'tardegned',
      title: 'Tar deg ned (Wildcard)',
      featuredArtists: ['Høy & Mørk', 'Felleshullet'],
      link: 'https://open.spotify.com/track/1xA6yuI8jA9obUV6hYOXFz?si=1b88bfb4a6e84af0'
    },
    {
      key: 'pardy',
      title: 'Pardy (Wildcard)',
      featuredArtists: ['Golf Swingz', 'Rocky Boy'],
      link: 'https://open.spotify.com/track/66MvQ22dbGx1nYLfMXuoUv?si=c211906793e04c30'
    }
  ]

  useEffect(() => {
    const loadingTimer = setTimeout(() => {
      setIsLoading(false)
      setShowLaserShow(true)
    }, 2000)

    const whiteStartTimer = setTimeout(() => {
      setShowWhiteFade(true)
    }, 3000) // Start white fade in the last 0.5s of laser show

    const laserTimer = setTimeout(() => {
      setShowLaserShow(false)
    }, 3500) // 1.5 seconds of laser show after 2 seconds of loading

    const fadeTimer = setTimeout(() => {
      setShowWhiteFade(false)
    }, 4000) // End white fade 0.5s after laser show ends

    return () => {
      clearTimeout(loadingTimer)
      clearTimeout(whiteStartTimer)
      clearTimeout(laserTimer)
      clearTimeout(fadeTimer)
    }
  }, [])

  return (
    <div className='bg-black min-h-[100dvh] max-w-[100vw] overflow-hidden'>
      {/* Navigation - only show after loading sequence */}
      {!isLoading && !showLaserShow && !showWhiteFade && (
        <Navigation />
      )}
      
      <LoadingSequence 
        isLoading={isLoading}
        showLaserShow={showLaserShow}
        showWhiteFade={showWhiteFade}
      />
      
      <MainContent 
        isLoading={isLoading}
        showLaserShow={showLaserShow}
        showWhiteFade={showWhiteFade}
        releasedTracks={releasedTracks}
      />
    </div>
  );
}

export default App
