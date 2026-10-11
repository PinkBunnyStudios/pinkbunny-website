import { useState } from 'react'
import Header from './components/Header/Header'
import Footer from './components/Footer/Footer'
import Home from './pages/Home'
import Portfolio from './pages/Portfolio'
import './styles/corporate_style.css'

function App() {
  const [currentPage, setCurrentPage] = useState<'home' | 'portfolio'>('home')

  const handleNavigation = (item: string) => {
    if (item.toLowerCase() === 'portfolio') {
      setCurrentPage('portfolio')
    } else {
      setCurrentPage('home')
    }
  }

  return (
    <div className="app-container" style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      {/* Corporate Header component */}
      <Header
        logoText="PinkBunnyStudios"
        menuItems={['Home', 'Services', 'Portfolio', 'Skills']}
        onNavigate={handleNavigation}
        activePage={currentPage}
      />

      <main style={{ flexGrow: 1 }}>
        {currentPage === 'home' ? <Home /> : <Portfolio />}
      </main>

      {/* Global Corporate Footer component */}
      <Footer copyrightName="PinkBunnyStudios" />
    </div>
  )
}

export default App