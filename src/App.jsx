
import './App.css'
import Navbar from './components/navbar/Navbar'
import Profile from './components/profile/Profile'
import About from './components/about/About'
import Experiences from './components/experiences/Experiences'
import Footer from './components/footer/Footer'

function App() {
  return (
    <div className="bg-indigo-50 min-h-screen">
      <Navbar />

      <main>
        <Profile />

        <div className="max-w-4xl mx-auto px-6 py-10 pt-20" id="about">
          <About />
          <Experiences />
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default App
