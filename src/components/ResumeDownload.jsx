import { useRef, useState } from 'react'
import { profile } from '../data'
import { RESUME_DOWNLOAD_EVENT } from './ResumeOverlay'
import './ResumeDownload.css'

// Repeat clicks inside this window are ignored, so one click = one download.
const COOLDOWN_MS = 4000

// Downloads the resume PDF natively (via the `download` attribute) and asks the
// full-screen ResumeOverlay to play. With reduced motion, the label just flips
// to "Saved ✓" instead.
const ResumeDownload = ({ variant = 'button', className = '', label = 'Resume' }) => {
  const lastClick = useRef(0)
  const [saved, setSaved] = useState(false)

  const onClick = (e) => {
    const now = Date.now()
    if (now - lastClick.current < COOLDOWN_MS) {
      e.preventDefault()
      return
    }
    lastClick.current = now

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setSaved(true)
      setTimeout(() => setSaved(false), 1600)
      return
    }
    window.dispatchEvent(new Event(RESUME_DOWNLOAD_EVENT))
  }

  const linkProps = {
    href: profile.resume,
    download: profile.resumeFileName,
    onClick,
    'aria-label': 'Download resume (PDF)',
    'data-cursor': 'PDF',
  }
  const text = <span className="rd-label">{saved ? 'Saved ✓' : label}</span>

  if (variant === 'link') {
    return (
      <a {...linkProps} className={`rd rd--link ${className}`.trim()}>
        {text}
      </a>
    )
  }

  return (
    <a {...linkProps} className={`btn btn-primary rd rd--button ${className}`.trim()}>
      <svg className="rd-icon" viewBox="0 0 14 14" fill="none" aria-hidden="true">
        <path className="rd-arrow" d="M7 1.5v7.5M3.5 5.5 7 9l3.5-3.5" />
        <path d="M1.5 12.5h11" />
      </svg>
      {text}
    </a>
  )
}

export default ResumeDownload
