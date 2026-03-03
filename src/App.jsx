import './App.css'
import Navbar from './component/NavBar/Navbar'
import About from './sections/About/About'
import Footer from './sections/Footer/Footer'
import Hero from './sections/Hero/Hero'
import NewProject from './sections/NewProject/NewProject'
import RecentWorks from './sections/RecentWorks/RecentWorks'

function App() {
  return (
    <div className='content'>
      <Navbar />
      <Hero />
      <About />
      <RecentWorks/>
      <NewProject/>
      <Footer/>
    </div>
  )
}

export default App
