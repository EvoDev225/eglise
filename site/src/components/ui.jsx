import { animate, motion, useInView, useReducedMotion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'

export const ease = [0.16, 1, 0.3, 1]
export const doux = [0.65, 0, 0.35, 1]
export const vue = { once: true, margin: '0px 0px -10% 0px' }

export function Reveal({ children, delay = 0, y = 26, x = 0, className = '', as = 'div', ...rest }) {
  const Comp = motion[as]
  return (
    <Comp
      className={className}
      initial={{ opacity: 0, y, x }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={vue}
      transition={{ duration: 0.8, delay, ease }}
      {...rest}
    >
      {children}
    </Comp>
  )
}

// Lignes de titre qui montent derrière un masque. La ligne `italique` passe en Fraunces italique.
export function Lignes({ lignes, className = '', as = 'h2', delai = 0, id, auto = false, italique = 1, classeItalique = '' }) {
  const Comp = motion[as]
  const declenche = auto ? { animate: 'vu' } : { whileInView: 'vu', viewport: vue }
  return (
    <Comp id={id} className={className} initial="cache" {...declenche}>
      {lignes.filter(Boolean).map((l, i, tout) => (
        <span key={i} className="block overflow-hidden pt-[0.04em] pb-[0.1em]">
          <motion.span
            className={`block ${i === italique ? `t-italique ${classeItalique}` : ''}`}
            variants={{ cache: { y: '110%' }, vu: { y: 0 } }}
            transition={{ duration: 0.85, delay: delai + i * 0.1, ease }}
          >
            {l}
            {i < tout.length - 1 && <span className="sr-only"> </span>}
          </motion.span>
        </span>
      ))}
    </Comp>
  )
}

// Photo dans une arche, qui s'ouvre de bas en haut avec un léger dézoom
export function PhotoArche({ src, alt, className = '', position = '50% 50%', delai = 0 }) {
  return (
    <motion.div
      className={`arche relative overflow-hidden bg-sable ${className}`}
      initial={{ clipPath: 'inset(100% 0% 0% 0% round 999px 999px 18px 18px)' }}
      whileInView={{ clipPath: 'inset(0% 0% 0% 0% round 999px 999px 18px 18px)' }}
      viewport={vue}
      transition={{ duration: 1.1, delay: delai, ease: doux }}
    >
      <motion.img
        src={src}
        alt={alt}
        loading="lazy"
        className="h-full w-full object-cover"
        style={{ objectPosition: position }}
        initial={{ scale: 1.15 }}
        whileInView={{ scale: 1 }}
        viewport={vue}
        transition={{ duration: 1.6, delay: delai, ease }}
      />
    </motion.div>
  )
}

export function Compteur({ valeur, brut = false, className = '' }) {
  const ref = useRef(null)
  const vu = useInView(ref, vue)
  const reduit = useReducedMotion()
  const [n, setN] = useState(brut ? valeur : 0)
  useEffect(() => {
    if (!vu || brut) return
    if (reduit) return setN(valeur)
    const c = animate(0, valeur, { duration: 1.8, ease, onUpdate: (v) => setN(Math.round(v)) })
    return () => c.stop()
  }, [vu, valeur, reduit, brut])
  const texte = brut ? String(n) : n.toLocaleString('fr-FR').replace(/\s/g, ' ')
  return (
    <span ref={ref} className={className} style={{ fontVariantNumeric: 'tabular-nums' }}>
      {texte}
    </span>
  )
}

// Libellé de section : petit losange + texte
export function Label({ children, clair = false, className = '' }) {
  return (
    <p className={`t-label flex items-center gap-3 ${clair ? 'text-or' : 'text-argile'} ${className}`}>
      <Croix className="h-3.5 w-3.5" />
      {children}
    </p>
  )
}

/* ---------- Icônes (SVG en ligne) ---------- */

export const Croix = ({ className = '' }) => (
  <svg viewBox="0 0 16 16" className={className} aria-hidden="true" fill="currentColor">
    <path d="M7 1h2v4h4v2H9v8H7V7H3V5h4z" />
  </svg>
)

export const Fleche = ({ size = 18, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M4 12h15M13 6l6 6-6 6" />
  </svg>
)

export const Coeur = ({ size = 18, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M12 21s-7.5-4.6-9.6-9.3C.9 8.3 3 4.5 6.8 4.5c2.1 0 3.7 1.2 5.2 3 1.5-1.8 3.1-3 5.2-3 3.8 0 5.9 3.8 4.4 7.2C19.5 16.4 12 21 12 21z" />
  </svg>
)

export const Bougie = ({ size = 18, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M12 2c1.6 1.8 2 3 2 4a2 2 0 0 1-4 0c0-1 .4-2.2 2-4z" fill="currentColor" stroke="none" />
    <rect x="8.5" y="10" width="7" height="12" rx="1" />
  </svg>
)

export const IconeTel = ({ size = 18, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z" />
  </svg>
)

export const IconeMessage = ({ size = 18, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M4 5h16v11H9l-5 4z" />
    <path d="M8 9.5h8M8 12.5h5" strokeLinecap="round" />
  </svg>
)

export const IconeHorloge = ({ size = 18, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className={className} aria-hidden="true">
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 2" />
  </svg>
)

export const IconeLieu = ({ size = 18, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" />
    <circle cx="12" cy="9.5" r="2.5" />
  </svg>
)

export const IconePlus = ({ size = 16, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" className={className} aria-hidden="true">
    <path d="M12 5v14M5 12h14" />
  </svg>
)

export const IconeCoche = ({ size = 16, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M5 12.5l4.5 4.5L19 7.5" />
  </svg>
)

// Fleur de flamboyant stylisée (5 pétales), motif de la marque
export const Fleur = ({ className = '' }) => (
  <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
    {[0, 72, 144, 216, 288].map((r) => (
      <ellipse key={r} cx="20" cy="10.5" rx="6" ry="9.5" fill="currentColor" transform={`rotate(${r} 20 20)`} opacity="0.92" />
    ))}
    <circle cx="20" cy="20" r="3.4" fill="var(--c-or)" />
  </svg>
)

// Logo : arche argile avec une croix claire
export function Logo({ className = '' }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <path d="M4 30V14a12 12 0 0 1 24 0v16z" fill="var(--c-lin)" />
      <path d="M15 9h2v5h4v2h-4v8h-2v-8h-4v-2h4z" fill="var(--c-argile)" />
    </svg>
  )
}

export function BadgeDemo({ texte, className = '' }) {
  return (
    <span className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[11px] font-extrabold tracking-[0.14em] uppercase ${className}`}>
      <span className="respire h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
      {texte}
    </span>
  )
}
