import Hero from '../components/home/Hero'
import PackagesSection from '../components/home/PackagesSection'
import AboutDaniela from '../components/home/AboutDaniela'
import ContactForm from '../components/home/ContactForm'

export default function Home() {
  return (
    <main>
      <Hero />
      <PackagesSection />
      <AboutDaniela />
      <ContactForm />
    </main>
  )
}
