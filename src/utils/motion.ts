/** Fast transition for sidebar width / main content offset */
export const sidebarTransition = { duration: 0.2, ease: [0.32, 0.72, 0, 1] as const }

export const springSnappy = { type: 'spring' as const, stiffness: 380, damping: 36, mass: 0.75 }
export const springSmooth = { type: 'spring' as const, stiffness: 280, damping: 30, mass: 0.85 }
export const springGentle = { type: 'spring' as const, stiffness: 220, damping: 26, mass: 0.95 }
export const springSoft = { type: 'spring' as const, stiffness: 200, damping: 28, mass: 1 }

export const easeOut = [0.22, 1, 0.36, 1] as const

export const pageTransition = {
  initial: { opacity: 0, y: 6, scale: 0.995 },
  animate: { opacity: 1, y: 0, scale: 1 },
  exit: { opacity: 0, y: -4, scale: 0.998 },
  transition: springSoft,
}

export const submenuTransition = {
  initial: { height: 0, opacity: 0 },
  animate: { height: 'auto', opacity: 1 },
  exit: { height: 0, opacity: 0 },
  transition: springGentle,
}
