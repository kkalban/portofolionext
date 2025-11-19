import Head from 'next/head'
import Header from '../components/Header'
import Footer from '../components/Footer'
import ContactForm from '../components/ContactForm'

export default function Contact() {
  return (
    <>
      <Head>
        <title>Contact - Portfolio</title>
      </Head>
      <Header />
      <main>
        <ContactForm />
      </main>
      <Footer />
    </>
  )
}
