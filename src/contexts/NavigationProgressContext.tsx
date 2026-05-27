import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import { useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { GlobalLoader } from '@/components/layout/GlobalLoader'

interface NavigationProgressContextValue {
  isNavigating: boolean
  progress: number
  start: () => void
  complete: () => void
}

const NavigationProgressContext = createContext<NavigationProgressContextValue | null>(null)

const MIN_NAV_MS = 380
const COMPLETE_MS = 280

function TopProgressBar({ progress, visible }: { progress: number; visible: boolean }) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="pointer-events-none fixed inset-x-0 top-0 z-[200]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <div className="relative h-[3px] w-full overflow-hidden bg-primary/10">
            <motion.div
              className="absolute inset-y-0 left-0 bg-gradient-to-r from-primary via-[oklch(0.62_0.18_200)] to-[oklch(0.68_0.16_280)] shadow-[0_0_12px] shadow-primary/50"
              style={{ width: `${progress}%` }}
              transition={{ type: 'spring', stiffness: 180, damping: 26 }}
            />
            <motion.div
              className="absolute inset-y-0 w-24 bg-gradient-to-r from-transparent via-white/50 to-transparent dark:via-white/25"
              animate={{ x: ['-100%', '400%'] }}
              transition={{ duration: 1.1, repeat: Infinity, ease: 'linear' }}
              style={{ left: `${Math.max(0, progress - 12)}%` }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export function NavigationProgressProvider({ children }: { children: ReactNode }) {
  const location = useLocation()
  const [progress, setProgress] = useState(0)
  const [visible, setVisible] = useState(false)
  const [showLoader, setShowLoader] = useState(false)
  const isNavigatingRef = useRef(false)
  const progressRef = useRef(0)
  const trickleRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const completeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const loaderTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const navStartRef = useRef(0)
  const isFirstPathRef = useRef(true)

  const clearTrickle = useCallback(() => {
    if (trickleRef.current) {
      clearInterval(trickleRef.current)
      trickleRef.current = null
    }
  }, [])

  const startTrickle = useCallback(() => {
    clearTrickle()
    trickleRef.current = setInterval(() => {
      setProgress((p) => {
        const next = p >= 92 ? p : p + (Math.random() * 6 + 2)
        progressRef.current = next
        return next
      })
    }, 160)
  }, [clearTrickle])

  const start = useCallback(() => {
    if (isNavigatingRef.current) return
    isNavigatingRef.current = true
    navStartRef.current = Date.now()
    setVisible(true)
    setProgress(8)
    progressRef.current = 8
    startTrickle()

    loaderTimerRef.current = setTimeout(() => {
      setShowLoader(true)
    }, 180)
  }, [startTrickle])

  const complete = useCallback(() => {
    clearTrickle()
    if (loaderTimerRef.current) clearTimeout(loaderTimerRef.current)

    const elapsed = Date.now() - navStartRef.current
    const wait = Math.max(0, MIN_NAV_MS - elapsed)

    if (completeTimerRef.current) clearTimeout(completeTimerRef.current)

    completeTimerRef.current = setTimeout(() => {
      setProgress(100)
      progressRef.current = 100

      setTimeout(() => {
        setVisible(false)
        setShowLoader(false)
        setProgress(0)
        progressRef.current = 0
        isNavigatingRef.current = false
      }, COMPLETE_MS)
    }, wait)
  }, [clearTrickle])

  // Initial app load
  useEffect(() => {
    start()
    const onReady = () => complete()
    if (document.readyState === 'complete') {
      const t = setTimeout(onReady, 450)
      return () => clearTimeout(t)
    }
    window.addEventListener('load', onReady)
    const fallback = setTimeout(onReady, 1000)
    return () => {
      window.removeEventListener('load', onReady)
      clearTimeout(fallback)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps -- run once on mount
  }, [])

  // Intercept internal link clicks
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const anchor = (e.target as HTMLElement).closest('a')
      if (!anchor) return
      if (anchor.target === '_blank' || anchor.hasAttribute('download')) return
      const href = anchor.getAttribute('href')
      if (!href || href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('tel:'))
        return
      if (href.startsWith('http') && !href.startsWith(window.location.origin)) return
      const path = href.startsWith('http')
        ? new URL(href).pathname
        : href.split('?')[0]
      if (path === location.pathname) return
      start()
    }
    document.addEventListener('click', handleClick, true)
    return () => document.removeEventListener('click', handleClick, true)
  }, [location.pathname, start])

  // Complete on route change
  useEffect(() => {
    if (isFirstPathRef.current) {
      isFirstPathRef.current = false
      return
    }
    if (!isNavigatingRef.current) start()
    complete()
  }, [location.pathname, start, complete])

  useEffect(
    () => () => {
      clearTrickle()
      if (completeTimerRef.current) clearTimeout(completeTimerRef.current)
      if (loaderTimerRef.current) clearTimeout(loaderTimerRef.current)
    },
    [clearTrickle],
  )

  const isNavigating = visible

  return (
    <NavigationProgressContext.Provider
      value={{ isNavigating, progress, start, complete }}
    >
      <TopProgressBar progress={progress} visible={visible} />
      <GlobalLoader show={showLoader && visible} progress={progress} />
      {children}
    </NavigationProgressContext.Provider>
  )
}

export function useNavigationProgress() {
  const ctx = useContext(NavigationProgressContext)
  if (!ctx) {
    throw new Error('useNavigationProgress must be used within NavigationProgressProvider')
  }
  return ctx
}
