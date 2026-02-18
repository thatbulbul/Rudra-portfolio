'use client'

import { useEffect } from 'react'
import { reelsData } from '../data/reelsData'
import ReelCard from './ReelCard'
import { scrollFadeUp } from '../animations/gsapAnimations'

export default function ReelGrid() {
  useEffect(() => {
    scrollFadeUp('.reel-card')
  }, [])

  return (
    <section className="reel-grid" id="work">
      <h2>Recent Work</h2>
      <div className="grid">
        {reelsData.map((reel) => (
          <ReelCard key={reel.id} {...reel} />
        ))}
      </div>
    </section>
  )
}
