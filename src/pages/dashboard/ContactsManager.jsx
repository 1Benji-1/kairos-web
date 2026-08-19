import { useState, useEffect } from 'react'
import { supabase } from '../../lib/supabase'

export default function ContactsManager() {
  const [contacts, setContacts] = useState([])
  const [loading, setLoading] = useState(true)

  async function fetchContacts() {
    setLoading(true)
    const { data, error } = await supabase.from('contactos').select('*').order('created_at', { ascending: false })
    if (!error && data) setContacts(data)
    setLoading(false)
  }

  useEffect(() => { fetchContacts() }, [])

  async function handleDelete(id, name) {
    if (!window.confirm(`¿Estás seguro de eliminar el mensaje de "${name}"?`)) return
    const { error } = await supabase.from('contactos').delete().eq('id', id)
    if (!error) fetchContacts()
  }

  if (loading) return <p className="text-center py-20 text-outline font-label-sm tracking-widest uppercase">Cargando bandeja...</p>

  return (
    <div>
      <div className="mb-12">
        <h2 className="font-headline-lg text-4xl text-tertiary mb-2">Bandeja de Entrada</h2>
        <p className="text-on-surface-variant">Solicitudes de contacto de tus clientes.</p>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {contacts.map((contact) => (
          <div key={contact.id} className="bg-white p-8 rounded-[24px] border border-outline-variant/20 shadow-sm relative group transition-all hover:shadow-md">

            <button
              onClick={() => handleDelete(contact.id, contact.name)}
              className="absolute top-8 right-8 text-outline hover:text-error transition-colors"
            >
              <span className="material-symbols-outlined">delete</span>
            </button>

            <div className="mb-8">
              <span className="font-label-sm text-[10px] text-secondary tracking-widest uppercase block mb-2">
                {new Date(contact.created_at).toLocaleDateString('es-ES', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
              </span>
              <h3 className="font-headline-md text-2xl text-tertiary">{contact.name}</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-y-6 gap-x-4 mb-8">
              <div>
                <span className="block text-[10px] font-label-sm tracking-widest uppercase text-outline mb-1">Email</span>
                <span className="text-sm font-medium text-tertiary">{contact.email}</span>
              </div>
              <div>
                <span className="block text-[10px] font-label-sm tracking-widest uppercase text-outline mb-1">Teléfono</span>
                <span className="text-sm font-medium text-tertiary">{contact.phone}</span>
              </div>
              <div>
                <span className="block text-[10px] font-label-sm tracking-widest uppercase text-outline mb-1">Fecha Evento</span>
                <span className="text-sm font-medium text-tertiary">{contact.date || 'No especificada'}</span>
              </div>
              <div>
                <span className="block text-[10px] font-label-sm tracking-widest uppercase text-outline mb-1">Invitados</span>
                <span className="text-sm font-medium text-tertiary">{contact.guests || '-'}</span>
              </div>
            </div>

            <div className="bg-surface-container-low p-6 rounded-xl border border-outline-variant/20">
              <span className="block text-[10px] font-label-sm tracking-widest uppercase text-secondary mb-3">
                Interés: {contact.package || 'Consulta general'}
              </span>
              <p className="text-on-surface-variant text-sm italic leading-relaxed">
                {contact.details ? `"${contact.details}"` : 'El cliente no dejó detalles adicionales.'}
              </p>
            </div>

          </div>
        ))}

        {contacts.length === 0 && (
          <div className="text-center py-20 bg-white border border-outline-variant/20 rounded-[24px]">
            <span className="material-symbols-outlined text-4xl text-outline/30 mb-4 block">inbox</span>
            <p className="text-outline font-label-sm tracking-widest uppercase">Tu bandeja está vacía</p>
          </div>
        )}
      </div>
    </div>
  )
}
