import Image from 'next/image'
import styles from '../styles/HeroSection.module.css'

export default function HeroSection() {
  return (
    <section className={styles.hero}>
      <div className={styles.profileImage}>
        <Image src="/profile-placeholder.jpg" alt="Photo de profil" width={150} height={150} />
      </div>
      <h1>Bienvenue sur mon portfolio</h1>
      <p>Développeur web passionné spécialisé en React et Next.js</p>
    </section>
  )
}
