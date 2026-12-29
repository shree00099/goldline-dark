import './Label.css'

/** Section eyebrow: optional green index number, a short rule, and an uppercase label. */
export default function Label({ n, children, as: Tag = 'p', className = '', tone }) {
  return (
    <Tag className={`label ${tone ? `label--${tone}` : ''} ${className}`.trim()}>
      {n && <span className="label__n num">{n}</span>}
      <span className="label__bar" aria-hidden="true" />
      <span className="label__text">{children}</span>
    </Tag>
  )
}
