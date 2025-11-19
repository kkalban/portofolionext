import Head from 'next/head'
import Header from '../components/Header'
import Footer from '../components/Footer'
import ProjectList from '../components/ProjectList'

export default function Projects() {
  return (
    <>
      <Head>
        <title>Projets - Portfolio</title>
      </Head>
      <Header />
      <main>
        <ProjectList />
      </main>
      <Footer />
    </>
  )
}
