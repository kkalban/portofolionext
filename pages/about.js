import Head from 'next/head'
import Header from '../components/Header'
import Footer from '../components/Footer'
import AboutContent from '../components/AboutContent'

export default function About() {
  return (
    <>
      <Head>
        <title>À propos - Portfolio</title>
      </Head>
      <Header />
      <main>
        <AboutContent />
      </main>
      <Footer />
    </>
  )
}
