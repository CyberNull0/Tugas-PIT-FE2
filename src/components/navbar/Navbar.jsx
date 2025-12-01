import React from 'react'

const Navbar = () => {
  const scrollToSection = (e, sectionId) => {
    e.preventDefault()
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50 w-full">
      <div className="max-w-5xl mx-auto px-6 h-16 flex justify-between items-center">

        <h2 className="text-lg font-bold text-indigo-600 mb-0">Portfolio</h2>

        <div className="flex space-x-4 md:space-x-6 text-gray-700 font-medium text-sm md:text-base">
          <a
            href="#profile"
            onClick={(e) => scrollToSection(e, 'profile')}
            className="inline-flex items-center h-full hover:text-indigo-600 transition-colors"
          >
            Profile
          </a>
          <a
            href="#about"
            onClick={(e) => scrollToSection(e, 'about')}
            className="inline-flex items-center h-full hover:text-indigo-600 transition-colors"
          >
            About
          </a>
          <a
            href="#experience"
            onClick={(e) => scrollToSection(e, 'experience')}
            className="inline-flex items-center h-full hover:text-indigo-600 transition-colors"
          >
            Experiences
          </a>
          <a
            href="#footer"
            onClick={(e) => scrollToSection(e, 'footer')}
            className="inline-flex items-center h-full hover:text-indigo-600 transition-colors"
          >
            Contact
          </a>
        </div>

      </div>
    </nav>
  )
}

export default Navbar