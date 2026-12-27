import AboutSection from '../components/AboutSection'
import ClosingSection from '../components/ClosingSection'
import HeroSection from '../components/HeroSection'
import ProcessSection from '../components/ProcessSection'
import ServicesSection from '../components/ServicesSection'
import WorkSection from '../components/WorkSection'

const HomeModule = () => (
  <div className="flex w-full flex-col gap-20 py-8">
    <HeroSection />
    <ServicesSection />
    <WorkSection />
    <ProcessSection />
    <AboutSection />
    <ClosingSection />
  </div>
)

export default HomeModule
