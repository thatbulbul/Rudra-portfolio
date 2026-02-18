'use client'

import { useEffect } from 'react'
import { revealText } from '../animations/gsapAnimations'

export default function HeroReels() {
  useEffect(() => {
    revealText('.hero h1')
  }, [])

  return (
    <section className="hero">
      <video
        className="hero-video"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
      >
        <source src="/videos/hero-reel.mp4" type="video/mp4" />
      </video>
      <div className="hero-overlay" />
      <div className="hero-content">
        <h1>CRAFTING STORIES THROUGH EDITS</h1>
        <p>Reels that stop the scroll</p>
        <div className="hero-cta">
          <a href="#work" className="btn-primary">View Work</a>
          <a href="#contact" className="btn-secondary">Let's Talk</a>
        </div>
      </div>
    </section>
  )
}
