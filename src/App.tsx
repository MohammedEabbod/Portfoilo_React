import './App.css'
import Nav from './components/NavBar/Nav'
import Hero from './components/Hero/Hero'
import PortfolioSection from './components/IconsTich/PortfolioSection'
import ProjectsSection from './components/projects/ProjectsSection'
import AboutAndFooter from './components/About_me/AboutMe'
function App() {

  return (
   <>
   <section className="HeroSection">
   <Nav />
   <Hero />
   </section>
   <PortfolioSection />
   <ProjectsSection />
   <AboutAndFooter />
   </>
  )
}

export default App
