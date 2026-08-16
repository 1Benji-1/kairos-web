export default function FaqAccordionItem({ item, isOpen, onToggle }) {
  return (
    <div className="bg-primary-container rounded-lg champagne-glow">
      <button
        className="faq-toggle w-full text-left px-6 py-5 flex justify-between items-center group"
        onClick={onToggle}
      >
        <span className="font-headline-md text-headline-md text-tertiary group-hover:text-secondary transition-colors text-lg">
          {item.q}
        </span>
        <span
          className="material-symbols-outlined text-secondary transition-transform duration-300"
          style={{ transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}
        >
          expand_more
        </span>
      </button>
      {isOpen && <div className="px-6 pb-5 text-on-surface-variant">{item.a}</div>}
    </div>
  )
}
