import { AnimatePresence, motion } from 'framer-motion'
import { useState, type FormEvent } from 'react'
import { calendarConfig } from '../../config/calendar'
import { useBackgroundMusic } from './BackgroundMusic'

interface Props {
  onUnlocked: () => void
}

export function LetterLockScreen({ onUnlocked }: Props) {
  const { start } = useBackgroundMusic()
  const [opened, setOpened] = useState(false)
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [exiting, setExiting] = useState(false)

  function openLetter() {
    if (opened) return
    setOpened(true)
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    const expected = calendarConfig.lock.password.trim().toLowerCase()
    const given = password.trim().toLowerCase()

    if (!given) {
      setError('Skriv lösenordet…')
      return
    }

    if (given !== expected) {
      setError('Fel lösenord — försök igen')
      return
    }

    setError('')
    // Start music only after the correct password (submit is a user gesture)
    start()
    setExiting(true)
  }

  return (
    <AnimatePresence onExitComplete={onUnlocked}>
      {!exiting && (
        <motion.div
          key="lock-screen"
          className="lock-screen"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45 }}
        >
          <div className={`lock-stage${opened ? ' lock-stage--open' : ''}`}>
            <button
              type="button"
              className={`envelope${opened ? ' envelope--open' : ''}`}
              aria-label={opened ? undefined : 'Öppna brevet'}
              tabIndex={opened ? -1 : 0}
              onClick={openLetter}
              disabled={opened}
            >
              <div className="envelope__body" aria-hidden="true" />
              <div className="envelope__side envelope__side--left" aria-hidden="true" />
              <div className="envelope__side envelope__side--right" aria-hidden="true" />
              <div className="envelope__bottom" aria-hidden="true" />

              <div className="envelope__flap-wrap" aria-hidden="true">
                <div className="envelope__flap">
                  <div className="envelope__flap-face envelope__flap-face--front" />
                  <div className="envelope__flap-face envelope__flap-face--back" />
                </div>
              </div>

              <div className="wax-seal" aria-hidden="true">
                <img
                  src={`${import.meta.env.BASE_URL}assets/wax-seal.png`}
                  alt=""
                />
              </div>
            </button>

            {/* Letter is a sibling (not inside 3D envelope) so it can sit on top */}
            <motion.div
              className={`letter-sheet${opened ? ' letter-sheet--front' : ''}`}
              initial={false}
              animate={
                opened
                  ? { y: 0, opacity: 1, scale: 1 }
                  : { y: 36, opacity: 0, scale: 0.98 }
              }
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              aria-hidden={!opened}
            >
              <p className="letter-cursive">
                Skriv in lösenordet för att komma till kalendern.
              </p>

              <form className="letter-form" onSubmit={handleSubmit}>
                <label className="visually-hidden" htmlFor="advent-password">
                  Lösenord
                </label>
                <input
                  id="advent-password"
                  className="letter-input"
                  type="password"
                  autoComplete="off"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value)
                    setError('')
                  }}
                  placeholder="Lösenord"
                  autoFocus={opened}
                  tabIndex={opened ? 0 : -1}
                />
                <button type="submit" className="letter-submit" tabIndex={opened ? 0 : -1}>
                  Öppna kalendern
                </button>
                {error && <p className="letter-error">{error}</p>}
              </form>

              <p className="letter-signoff">
                Med värme,
                <br />
                {calendarConfig.senderName}
              </p>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
