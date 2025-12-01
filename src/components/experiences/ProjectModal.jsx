import React, { useEffect } from 'react'

const ProjectModal = ({ item, onClose }) => {
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [onClose])

  if (!item) return null

  return (
    <div
      id="project-modal"
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />

      <div className="relative max-w-2xl w-full bg-white rounded-xl shadow-2xl overflow-hidden z-10">
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-600 hover:text-gray-900"
          aria-label="Close preview"
        >
          ✕
        </button>

        <img src={item.img} alt={item.title} className="w-full h-64 object-cover" />

        <div className="p-6">
          <h3 className="text-2xl font-bold mb-2">{item.title}</h3>
          <p className="text-gray-700 mb-4">{item.desc}</p>

          <div className="flex justify-end">
            <button
              onClick={onClose}
              className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProjectModal
