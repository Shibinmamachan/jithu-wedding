import { useEffect, useState } from 'react'
import Intro from './components/Intro'
import StorySection from './components/StorySection'
import FinalInvitation from './components/FinalInvitation'
import MusicPlayer from './components/MusicPlayer'
import ChapterNav from './components/ChapterNav'
import FloatingPetals from './components/FloatingPetals'

export default function App() {
  const [opened, setOpened] = useState(false)

  useEffect(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual'
    window.scrollTo(0, 0)
  }, [])

  // keep the page still behind the black intro screen
  useEffect(() => {
    document.documentElement.style.overflow = opened ? '' : 'hidden'
    if (opened) window.scrollTo(0, 0)
  }, [opened])

  return (
    <>
      {!opened && <Intro onOpen={() => setOpened(true)} />}
      {opened && (
        <>
          <MusicPlayer />
          <ChapterNav />
          <FloatingPetals fixed count={14} speed={0.8} />
        </>
      )}
      <main aria-hidden={!opened}>
        <StorySection />
        <FinalInvitation />
      </main>
    </>
  )
}
