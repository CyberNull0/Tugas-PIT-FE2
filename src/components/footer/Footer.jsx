import React from 'react'

const Footer = () => {
  return (
    <section id="footer" className="bg-indigo-600 py-16 text-white mt-20">
      <div className="max-w-4xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8 text-center font-bold">
        <a
          href="https://mail.google.com/mail/?view=cm&fs=1&to=rizkywarna@student.ub.ac.id"
          target="_blank"
          rel="noreferrer"
          className="hover:text-indigo-200 transition-colors"
        >
          Email
        </a>

        <a
          href="https://www.instagram.com/rizkyinvalid"
          target="_blank"
          rel="noreferrer"
          className="hover:text-indigo-200 transition-colors"
        >
          Instagram
        </a>

        <a
          href="https://www.linkedin.com/in/muhammad-rizky-anugraha-adi-743491260/"
          target="_blank"
          rel="noreferrer"
          className="hover:text-indigo-200 transition-colors"
        >
          Linkedin
        </a>
      </div>
    </section>
  )
}

export default Footer
