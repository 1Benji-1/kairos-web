import { useState } from 'react'
import FaqAccordionItem from './FaqAccordionItem'

export default function FaqTabs({ categories }) {
  const [activeTab, setActiveTab] = useState(categories[0]?.id)
  const [openQuestion, setOpenQuestion] = useState(null)

  function selectTab(id) {
    setActiveTab(id)
    setOpenQuestion(null)
  }

  const activeCategory = categories.find((cat) => cat.id === activeTab)

  return (
    <>
      <div className="mb-12 flex justify-center gap-4 flex-wrap">
        {categories.map((cat) => {
          const isActive = cat.id === activeTab
          return (
            <button
              key={cat.id}
              onClick={() => selectTab(cat.id)}
              className={`px-6 py-3 rounded-full border font-label-sm text-label-sm tracking-widest transition-colors ${
                isActive
                  ? 'border-secondary text-secondary bg-secondary/10'
                  : 'border-outline-variant text-on-surface-variant hover:border-secondary hover:text-secondary'
              }`}
            >
              {cat.label}
            </button>
          )
        })}
      </div>

      <div className="space-y-4">
        {activeCategory?.items.map((item, index) => (
          <FaqAccordionItem
            key={item.q}
            item={item}
            isOpen={openQuestion === index}
            onToggle={() => setOpenQuestion(openQuestion === index ? null : index)}
          />
        ))}
      </div>
    </>
  )
}
