import Reveal from './Reveal'

function SectionHeading({ eyebrow, title, description, align = 'left' }) {
  const alignment =
    align === 'center' ? 'mx-auto max-w-3xl text-center' : 'max-w-2xl'

  return (
    <Reveal className={alignment}>
      <span className="eyebrow section-eyebrow">{eyebrow}</span>
      <h2 className="section-title">{title}</h2>
      <p className="section-copy">{description}</p>
    </Reveal>
  )
}

export default SectionHeading
