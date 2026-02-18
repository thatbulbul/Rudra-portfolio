'use client'

export default function FeaturedShowreel() {
  return (
    <section className="featured">
      <h2>Featured Showreel</h2>
      <div className="video-container">
        <video controls>
          <source src="/videos/showreel.mp4" type="video/mp4" />
        </video>
      </div>
    </section>
  )
}
