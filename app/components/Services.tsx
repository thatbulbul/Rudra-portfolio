export default function Services() {
  const services = [
    { title: 'Commercial Editing', desc: 'High-impact ads and promos' },
    { title: 'Music Videos', desc: 'Creative storytelling through music' },
    { title: 'Corporate Videos', desc: 'Professional brand content' },
    { title: 'Social Media', desc: 'Engaging short-form content' },
  ]

  return (
    <section className="services" id="services">
      <h2>Services</h2>
      <div className="services-grid">
        {services.map((service, i) => (
          <div key={i} className="service-card">
            <h3>{service.title}</h3>
            <p>{service.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
