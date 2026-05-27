import { AnimatePresence, motion } from 'framer-motion'
import { GraduationCap, Loader2 } from 'lucide-react'
import { sidebarTransition } from '@/utils/motion'

interface GlobalLoaderProps {
  show: boolean
  progress?: number
}

const RADIUS = 52
const CIRCUMFERENCE = 2 * Math.PI * RADIUS

export function GlobalLoader({ show, progress = 0 }: GlobalLoaderProps) {
  const strokeOffset = CIRCUMFERENCE - (progress / 100) * CIRCUMFERENCE

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[199] flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          role="status"
          aria-live="polite"
          aria-label="Loading"
        >
          {/* Backdrop */}
          <motion.div
            className="absolute inset-0 bg-background/50 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />
          <div
            className="pointer-events-none absolute inset-0 opacity-60"
            style={{
              backgroundImage: `
                radial-gradient(ellipse 50% 40% at 50% 50%, oklch(0.55 0.2 264 / 0.12), transparent),
                radial-gradient(circle at 20% 30%, oklch(0.62 0.16 200 / 0.08), transparent 40%),
                radial-gradient(circle at 80% 70%, oklch(0.65 0.16 280 / 0.08), transparent 40%)
              `,
            }}
          />

          {/* Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 8 }}
            transition={sidebarTransition}
            className="relative w-full max-w-[300px]"
          >
            {/* Gradient border glow */}
            <div className="absolute -inset-px rounded-3xl bg-gradient-to-br from-primary/40 via-[oklch(0.62_0.18_200)]/30 to-[oklch(0.68_0.16_280)]/40 opacity-80 blur-sm" />

            <div className="relative overflow-hidden rounded-3xl border border-white/20 bg-card/95 shadow-[var(--shadow-premium-lg)] backdrop-blur-2xl dark:border-white/10">
              {/* Inner shine */}
              <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-primary/10 to-transparent" />

              <div className="relative flex flex-col items-center px-8 pb-8 pt-10">
                {/* Circular progress + logo */}
                <div className="relative mb-6 flex h-[132px] w-[132px] items-center justify-center">
                  {/* Rotating outer ring */}
                  <motion.div
                    className="absolute inset-0 rounded-full bg-[conic-gradient(from_0deg,oklch(0.55_0.2_264),oklch(0.62_0.18_200),oklch(0.68_0.16_280),oklch(0.55_0.2_264))] p-[3px] opacity-30"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
                  >
                    <div className="h-full w-full rounded-full bg-card" />
                  </motion.div>

                  {/* Progress ring */}
                  <svg
                    className="absolute h-[120px] w-[120px] -rotate-90"
                    viewBox="0 0 120 120"
                    aria-hidden
                  >
                    <circle
                      cx="60"
                      cy="60"
                      r={RADIUS}
                      fill="none"
                      stroke="var(--muted)"
                      strokeWidth="4"
                      strokeOpacity={0.35}
                    />
                    <motion.circle
                      cx="60"
                      cy="60"
                      r={RADIUS}
                      fill="none"
                      stroke="url(#loaderGradient)"
                      strokeWidth="4"
                      strokeLinecap="round"
                      strokeDasharray={CIRCUMFERENCE}
                      animate={{ strokeDashoffset: strokeOffset }}
                      transition={{ type: 'spring', stiffness: 120, damping: 20 }}
                    />
                    <defs>
                      <linearGradient id="loaderGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="oklch(0.55 0.2 264)" />
                        <stop offset="50%" stopColor="oklch(0.62 0.18 200)" />
                        <stop offset="100%" stopColor="oklch(0.68 0.16 280)" />
                      </linearGradient>
                    </defs>
                  </svg>

                  {/* Logo center */}
                  <div className="relative flex flex-col items-center">
                    <motion.div
                      className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-[oklch(0.62_0.18_200)] text-primary-foreground shadow-lg shadow-primary/35"
                      animate={{ scale: [1, 1.04, 1] }}
                      transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                    >
                      <GraduationCap className="h-8 w-8" />
                    </motion.div>
                  </div>

                  {/* Percentage badge */}
                  <motion.div
                    className="absolute -bottom-1 rounded-full border border-border/50 bg-background/90 px-2.5 py-0.5 text-xs font-bold tabular-nums text-primary shadow-sm backdrop-blur-sm"
                    key={Math.round(progress)}
                    initial={{ scale: 0.9, opacity: 0.8 }}
                    animate={{ scale: 1, opacity: 1 }}
                  >
                    {Math.round(progress)}%
                  </motion.div>
                </div>

                {/* Text */}
                <div className="text-center">
                  <div className="flex items-center justify-center gap-2">
                    <Loader2 className="h-4 w-4 animate-spin text-primary" />
                    <p className="text-base font-semibold tracking-tight">Loading EduSphere</p>
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Preparing your workspace…
                  </p>
                </div>

                {/* Linear progress bar */}
                <div className="mt-6 w-full">
                  <div className="h-1.5 overflow-hidden rounded-full bg-muted/60">
                    <motion.div
                      className="h-full rounded-full bg-gradient-to-r from-primary via-[oklch(0.62_0.18_200)] to-[oklch(0.68_0.16_280)]"
                      style={{ width: `${progress}%` }}
                      transition={{ type: 'spring', stiffness: 100, damping: 20 }}
                    />
                  </div>
                  <div className="mt-2 flex justify-between text-[10px] font-medium text-muted-foreground">
                    <span>Please wait</span>
                    <span className="tabular-nums">{Math.round(progress)}%</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
