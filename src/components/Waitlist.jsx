import { useState } from 'react'

const STORAGE_KEY = 'hanmogum-waitlist'
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function readWaitlist() {
  let saved
  try {
    saved = window.localStorage.getItem(STORAGE_KEY)
  } catch {
    return { emails: [], failed: true, readable: false }
  }

  if (!saved) return { emails: [], failed: false, readable: true }

  try {
    const parsed = JSON.parse(saved)
    if (!Array.isArray(parsed)) {
      return { emails: [], failed: true, readable: true }
    }

    return {
      emails: parsed.filter((email) => typeof email === 'string'),
      failed: false,
      readable: true,
    }
  } catch {
    return { emails: [], failed: true, readable: true }
  }
}

function Waitlist({ content }) {
  const [waitlist, setWaitlist] = useState(readWaitlist)
  const [email, setEmail] = useState('')
  const [messageKey, setMessageKey] = useState(
    waitlist.failed ? 'storageError' : '',
  )

  const handleSubmit = (event) => {
    event.preventDefault()
    const normalizedEmail = email.trim().toLowerCase()

    if (!EMAIL_PATTERN.test(normalizedEmail)) {
      setMessageKey('error')
      return
    }

    const currentWaitlist = readWaitlist()
    if (!currentWaitlist.readable) {
      setWaitlist(currentWaitlist)
      setMessageKey('storageError')
      return
    }

    const duplicate = currentWaitlist.emails.some(
      (savedEmail) => savedEmail.trim().toLowerCase() === normalizedEmail,
    )

    setWaitlist(currentWaitlist)
    if (duplicate) {
      setMessageKey('duplicate')
      return
    }

    const updatedEmails = [...currentWaitlist.emails, normalizedEmail]
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedEmails))
      setWaitlist({ emails: updatedEmails, failed: false })
      setEmail('')
      setMessageKey('done')
    } catch {
      setMessageKey('storageError')
    }
  }

  return (
    <section className="waitlist-section section-wrap" id="waitlist">
      <div className="news-card waitlist-card">
        <p className="eyebrow">{content.eyebrow}</p>
        <h2>{content.title}</h2>
        <p className="news-description">{content.description}</p>
        <form className="waitlist-form" noValidate onSubmit={handleSubmit}>
          <label className="visually-hidden" htmlFor="waitlist-email">
            {content.emailLabel}
          </label>
          <input
            id="waitlist-email"
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder={content.placeholder}
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            aria-describedby="waitlist-feedback"
          />
          <button className="button button-primary" type="submit">
            {content.button}
          </button>
        </form>
        <p className="waitlist-feedback" id="waitlist-feedback" role="status">
          {messageKey ? content[messageKey] : ''}
        </p>
        <p className="waitlist-count">
          {content.countLabel.replace('{count}', String(waitlist.emails.length))}
        </p>
      </div>
    </section>
  )
}

export default Waitlist
