import './Label.css'

/** Section eyebrow: a short sentence-case label in the accent colour. */
export default function Label({ children, as: Tag = 'p', className = '' }) {
  return <Tag className={`label ${className}`.trim()}>{children}</Tag>
}
