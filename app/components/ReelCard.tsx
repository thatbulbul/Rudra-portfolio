'use client'

import { useRef } from 'react'
import { reelCardHover } from '../animations/gsapAnimations'

interface ReelCardProps {
  id: number
  title: string
  videoSrc: string
  thumbnail: string
  platform: string
  client: string
}

export default function ReelCard({ title, videoSrc, thumbnail, platform, client }: ReelCardProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const cardRef = useRef<HTMLDivElement>(null)

  const handleMouseEnter = () => {
    videoRef.current?.play()
    if (cardRef.current) reelCardHover(cardRef.current, true)
  }

  const handleMouseLeave = () => {
    videoRef.current?.pause()
    if (cardRef.current) reelCardHover(cardRef.current, false)
  }

  return (
    <div
      ref={cardRef}
      className="reel-card"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div className="reel-video-wrapper">
        <video
          ref={videoRef}
          muted
          loop
          playsInline
          preload="metadata"
          poster={thumbnail}
        >
          <source src={videoSrc} type="video/mp4" />
        </video>
      </div>
      <div className="reel-info">
        <h3>{title}</h3>
        <p>{client} • {platform}</p>
      </div>
    </div>
  )
}
