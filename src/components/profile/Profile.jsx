import React from 'react'

const Profile = () => {
  return (
    <section id="profile" className="bg-indigo-600 py-8 text-white h-screen flex flex-col justify-center items-center">
      <img
        src="https://cdn.discordapp.com/attachments/993934028157747241/1440945669677256775/1763618603502.png?ex=692bde3b&is=692a8cbb&hm=df6e816f45affa13b42fe202eccc47bcf84148bb59653d7231467c23476e0282&"
        alt="profile"
        className="mx-auto mb-6 rounded-full border-4 border-white/30 w-48 h-48 md:w-60 md:h-60 object-cover"
      />

      <h1 className="text-center text-2xl md:text-5xl font-bold text-red-1000">
        Muhammad Rizky Anugraha Adi
      </h1>

      <p className="text-center text-purple-100 text-base md:text-lg">
        Information System Student | Aspiring Full-Stack Developer
      </p>
    </section>
  )
}

export default Profile
