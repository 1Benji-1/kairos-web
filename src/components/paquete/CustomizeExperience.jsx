import { useState } from 'react'

export default function CustomizeExperience({ addons }) {
  const [selected, setSelected] = useState([])

  function toggle(title) {
    setSelected((prev) => (prev.includes(title) ? prev.filter((t) => t !== title) : [...prev, title]))
  }

  return (
    <section className="mb-24">
      <h2 className="font-headline-lg text-headline-lg text-center mb-12">Personaliza tu Experiencia</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {addons.map((addon) => {
          const isChecked = selected.includes(addon.title)
          return (
            <label key={addon.title} className="cursor-pointer group block">
              <input
                className="peer sr-only"
                type="checkbox"
                checked={isChecked}
                onChange={() => toggle(addon.title)}
              />
              <div
                className={`p-6 rounded-xl border transition-all duration-300 h-full flex flex-col items-center text-center ${
                  isChecked
                    ? 'border-secondary bg-secondary/5'
                    : 'border-outline-variant/30 bg-surface'
                }`}
              >
                <span
                  className={`material-symbols-outlined mb-4 text-3xl transition-colors ${
                    isChecked ? 'text-secondary' : 'text-outline group-hover:text-secondary'
                  }`}
                >
                  {addon.icon}
                </span>
                <h3 className="font-label-sm text-label-sm uppercase tracking-wide mb-2">{addon.title}</h3>
                <p className="text-sm text-on-surface-variant">{addon.text}</p>
              </div>
            </label>
          )
        })}
      </div>
    </section>
  )
}
