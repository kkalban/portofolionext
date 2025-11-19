import { useState } from 'react'
import styles from '../styles/ContactForm.module.css'

export default function ContactForm() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  function handleChange(e) {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  function handleSubmit(e) {
    e.preventDefault()
    // Ici vous pouvez ajouter la logique d'envoi
    setSubmitted(true)
  }

  return (
    <section>
      <h2>Contactez-moi</h2>
      {submitted ? (
        <p>Merci pour votre message ! Je vous répondrai bientôt.</p>
      ) : (
        <form onSubmit={handleSubmit} className={styles.form}>
          <label>
            Nom:
            <input type="text" name="name" value={formData.name} onChange={handleChange} required />
          </label>
          <label>
            Email:
            <input type="email" name="email" value={formData.email} onChange={handleChange} required />
          </label>
          <label>
            Message:
            <textarea name="message" value={formData.message} onChange={handleChange} required />
          </label>
          <button type="submit">Envoyer</button>
        </form>
      )}
    </section>
  )
}
