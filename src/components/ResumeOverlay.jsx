import { useEffect, useRef } from 'react'
import { gsap, useGSAP } from '../lib/gsap'
import { profile } from '../data'
import './ResumeOverlay.css'

export const RESUME_DOWNLOAD_EVENT = 'resume:download'

const WORD = 'RESUME'
const SHEET_LINES = ['92%', '78%', '86%', '64%', '90%', '72%', '58%']
const SCRAMBLE_CHARS = '01'

// Full-screen curtain played while the resume PDF downloads. Triggered by
// ResumeDownload via a window event so a single overlay serves every link.
const ResumeOverlay = ({ lenisRef }) => {
  const rootRef = useRef(null)
  const tlRef = useRef(null)
  const { contextSafe } = useGSAP({ scope: rootRef })

  useEffect(() => {
    const play = contextSafe(() => {
      if (tlRef.current) return

      const root = rootRef.current
      const q = gsap.utils.selector(root)
      const [lime, ink] = q('.ro-panel')
      const count = q('.ro-count')[0]
      const status = q('.ro-status')[0]
      const progress = { value: 0 }

      lenisRef?.current?.stop()

      tlRef.current = gsap
        .timeline({
          defaults: { ease: 'expo.inOut' },
          onComplete: () => {
            gsap.set(root, { display: 'none' })
            lenisRef?.current?.start()
            tlRef.current = null
          },
        })
        .set(root, { display: 'block' })
        .set([lime, ink], { yPercent: 100 })
        .set(q('.ro-char'), { yPercent: 110 })
        .set(q('.ro-line'), { scaleX: 0 })
        .set(q('.ro-sheet'), { y: 40, rotate: -6, scale: 1, autoAlpha: 0 })
        .set(q('.ro-stamp'), { scale: 0, rotate: -30 })
        .set(q('.ro-tray'), { y: 24, autoAlpha: 0 })
        .set(q('.ro-tray'), { className: 'ro-tray' })
        .set(q('.ro-fade'), { y: 16, autoAlpha: 0 })
        .set(q('.ro-bar-fill'), { scaleX: 0 })
        .call(() => {
          count.textContent = '000'
          status.textContent = 'Preparing file…'
        })
        // Curtain in: lime leads, ink follows.
        .to([lime, ink], { yPercent: 0, duration: 0.8, stagger: 0.12 })
        .to(q('.ro-sheet'), { y: 0, rotate: 0, autoAlpha: 1, duration: 0.7, ease: 'power3.out' }, '-=0.25')
        .to(q('.ro-char'), { yPercent: 0, duration: 0.8, stagger: 0.05, ease: 'power4.out' }, '<0.05')
        .to(q('.ro-fade'), { y: 0, autoAlpha: 1, duration: 0.5, stagger: 0.06, ease: 'power3.out' }, '<0.2')
        // "Printing" the sheet while the counter and bar run. Starts as soon as the
        // curtain is in, overlapping the title reveal so nothing sits idle.
        .addLabel('load', 1.05)
        .to(q('.ro-tray'), { y: 0, autoAlpha: 1, duration: 0.5, ease: 'power3.out' }, 'load')
        .to(
          progress,
          {
            value: 100,
            duration: 1.3,
            ease: 'power2.inOut',
            onUpdate: () => {
              count.textContent = String(Math.round(progress.value)).padStart(3, '0')
            },
          },
          'load'
        )
        .to(q('.ro-bar-fill'), { scaleX: 1, duration: 1.3, ease: 'power2.inOut' }, 'load')
        .to(q('.ro-line'), { scaleX: 1, duration: 0.35, stagger: 0.14, ease: 'power2.out' }, 'load')
        .to(status, { duration: 0.5, scrambleText: { text: 'Downloading…', chars: SCRAMBLE_CHARS } }, 'load')
        // Done: stamp the sheet, then it flies into the tray.
        .addLabel('saved', 'load+=1.3')
        .to(q('.ro-stamp'), { scale: 1, rotate: 0, duration: 0.5, ease: 'back.out(2.2)' }, 'saved')
        .to(status, { duration: 0.5, scrambleText: { text: 'Saved to downloads ✓', chars: SCRAMBLE_CHARS } }, 'saved')
        .to(
          q('.ro-sheet'),
          {
            y: () => {
              const sheet = q('.ro-sheet')[0].getBoundingClientRect()
              const tray = q('.ro-tray')[0].getBoundingClientRect()
              return tray.top + tray.height / 2 - (sheet.top + sheet.height / 2)
            },
            scale: 0.18,
            rotate: 8,
            duration: 0.65,
            ease: 'power3.in',
          },
          'saved+=0.55'
        )
        .set(q('.ro-sheet'), { autoAlpha: 0 })
        .set(q('.ro-tray'), { className: 'ro-tray is-full' }, '<')
        .to(q('.ro-tray'), { y: 7, duration: 0.12, ease: 'power2.out', yoyo: true, repeat: 1 }, '<')
        // Word exits, curtain lifts: ink first, then lime.
        .to(q('.ro-char'), { yPercent: -110, duration: 0.6, stagger: 0.04, ease: 'power3.in' }, '+=0.15')
        .to(q('.ro-fade, .ro-tray'), { autoAlpha: 0, duration: 0.3 }, '<0.2')
        .to([ink, lime], { yPercent: -100, duration: 0.85, stagger: 0.1 }, '-=0.15')
    })

    window.addEventListener(RESUME_DOWNLOAD_EVENT, play)
    return () => window.removeEventListener(RESUME_DOWNLOAD_EVENT, play)
  }, [contextSafe, lenisRef])

  // Clicking the overlay fast-forwards it.
  const skip = () => tlRef.current?.timeScale(3)

  return (
    <div ref={rootRef} className="resume-overlay" role="status" aria-live="polite" onClick={skip}>
      <div className="ro-panel ro-panel-lime" />
      <div className="ro-panel ro-panel-ink" />

      <div className="ro-content">
        <div className="ro-top ro-fade">
          <span>{profile.resumeFileName}</span>
          <span>PDF · 1 page</span>
        </div>

        <div className="ro-center">
          <div className="ro-sheet" aria-hidden="true">
            <span className="ro-sheet-head" />
            {SHEET_LINES.map((width, i) => (
              <span key={i} className="ro-line" style={{ width }} />
            ))}
            <span className="ro-stamp">
              <svg viewBox="0 0 14 14" fill="none">
                <path d="M2.5 7.5 5.5 10.5 11.5 3.5" />
              </svg>
            </span>
          </div>

          <h2 className="ro-word" aria-label="Resume">
            {WORD.split('').map((char, i) => (
              <span key={i} className="ro-mask" aria-hidden="true">
                <span className="ro-char">{char}</span>
              </span>
            ))}
          </h2>

          <p className="ro-sub ro-fade">
            {profile.name} — <em>{profile.role}</em>
          </p>
        </div>

        <div className="ro-tray" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none">
            <path d="M12 3v11M7.5 9.5 12 14l4.5-4.5" />
            <path d="M3.5 14.5v4a2 2 0 0 0 2 2h13a2 2 0 0 0 2-2v-4" />
          </svg>
        </div>

        <div className="ro-foot ro-fade">
          <span className="ro-status">Preparing file…</span>
          <span className="ro-count">000</span>
          <div className="ro-bar">
            <div className="ro-bar-fill" />
          </div>
        </div>
      </div>
    </div>
  )
}

export default ResumeOverlay
