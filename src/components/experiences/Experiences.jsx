import React, { useState } from 'react'
import ProjectModal from './ProjectModal'

const data = [
  {
    id: 1,
    title: 'KBMDSI FILKOM UB',
    img:
      'https://cdn.discordapp.com/attachments/993934028157747241/1441039675975532604/20251120_191700.jpg?ex=692c35c7&is=692ae447&hm=02e14de67610e08dd4a1d75a0f5d92bf28d427d5b4647d244842e22e9290b67c&',
    desc:
      'I am a junior staff member at KBMDSI UB in the PIT department. I have experience in organisation and Front-End development.'
  },
  {
    id: 2,
    title: 'DAIKAZOKU FILKOM UB',
    img:
      'https://cdn.discordapp.com/attachments/993934028157747241/1441047845695258717/IMG-20251115-WA0239.jpg?ex=692b94a3&is=692a4323&hm=13588771db5eacfc32ceecfd06af2a377283c960a70c22c92670f959712986a6&',
    desc:
      'Member of Daikazoku, a global learning community centered on Japanese Culture. Familiar with Japanese Culture and Language.'
  }
]

const Experiences = () => {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(null)

  const openModal = (item) => {
    setActive(item)
    setOpen(true)
  }

  const closeModal = () => {
    setOpen(false)
    setActive(null)
  }

  return (
    <section id="experience">
      <h3 className="text-2xl md:text-3xl text-indigo-600 font-bold my-8 text-left">Experiences</h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {data.map((item) => (
          <button
            key={item.id}
            onClick={() => openModal(item)}
            className="group p-5 bg-white rounded-2xl shadow-md hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 text-left"
            aria-haspopup="dialog"
            aria-controls="project-modal"
          >
            <div className="h-66 overflow-hidden rounded-xl">
              <div className="relative">
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-full h-36 object-cover mb-3 rounded-xl transform group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/25 transition-colors duration-300 flex items-end justify-center">
                  <span className="opacity-0 group-hover:opacity-100 text-white text-sm mb-3 px-3 py-1 rounded-md">
                    Click to preview
                  </span>
                </div>
              </div>

              <h3 className="text-xl font-bold">{item.title}</h3>
              <p className="text-gray-600 mt-2">{item.desc}</p>
            </div>
          </button>
        ))}
      </div>

      {open && active && <ProjectModal item={active} onClose={closeModal} />}
    </section>
  )
}

export default Experiences
