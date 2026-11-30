import { useState } from 'react'
import { HashRouter, Navigate, Route, Routes } from 'react-router-dom'
import {
  BackgroundMusicProvider,
  MusicToggle,
} from './components/lock/BackgroundMusic'
import { LetterLockScreen } from './components/lock/LetterLockScreen'
import { DevUnlockButton } from './components/layout/DevUnlockButton'
import { Snowfall } from './components/layout/Snowfall'
import { DayPage } from './pages/DayPage'
import { HomePage } from './pages/HomePage'
import { isDevPreview } from './utils/devPreview'

/**
 * HashRouter works reliably on GitHub Pages (no server rewrite rules needed).
 * URLs look like: https://you.github.io/repo/#/day/1
 *
 * Unlock is only kept in memory — refresh shows the letter lock screen again.
 */
export default function App() {
  const [unlocked, setUnlocked] = useState(false)
  const [devTick, setDevTick] = useState(0)

  return (
    <BackgroundMusicProvider>
      <div className="app-shell">
        <Snowfall />
        <DevUnlockButton
          onChange={(active) => {
            setDevTick((n) => n + 1)
            if (active) setUnlocked(true)
          }}
        />

        {!unlocked ? (
          <LetterLockScreen onUnlocked={() => setUnlocked(true)} />
        ) : (
          <HashRouter>
            <MusicToggle />
            <main className="app-content">
              <Routes>
                <Route
                  path="/"
                  element={
                    <HomePage
                      key={isDevPreview() ? `dev-${devTick}` : `live-${devTick}`}
                    />
                  }
                />
                <Route path="/day/:dayNumber" element={<DayPage key={devTick} />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </main>
          </HashRouter>
        )}
      </div>
    </BackgroundMusicProvider>
  )
}
