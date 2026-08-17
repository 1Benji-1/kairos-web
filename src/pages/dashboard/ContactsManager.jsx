import { useState, useEffect } from 'react'
import { supabase } from '../../lib/supabase'

export default function ContactsManager() {
  const [contacts, setContacts] = useState([])
  const [loading, setLoading] = useState(true)

  async function fetchContacts() {
    setLoading(true)
    const { data, error } = await supabase
      .from('contactos')
      .select('*')
      .order('created_at', { ascending: false })

    if (!error && data) {
      setContacts(data)
    }
    setLoading(false)
  }

  useEffect(() => {
    fetchContacts()
  }, [])

  async function handleDelete(id, name) {
    if (!window.confirm(`¿Estás seguro de eliminar el mensaje de "${name}"?`)) return
    const { error } = await supabase.from('contactos').delete().eq('id', id)
    if (!error) {
      fetchContacts()
    } else {
      alert('Error al eliminar: ' + error.message)
    }
  }

  if (loading) return <p className="text-center py-12">Cargando mensajes...</p>

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h2 className="font-headline-md text-tertiary">Bandeja de Mensajes</h2>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {contacts.map((contact) => (
          <div key={contact.id} className="bg-surface-container p-6 rounded-xl border border-outline-variant/30 flex flex-col md:flex-row justify-between gap-6">
            <div className="flex-grow space-y-4">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-headline-md text-tertiary">{contact.name}</h3>
                  <p className="font-label-sm text-secondary tracking-widest uppercase">{new Date(contact.created_at).toLocaleDateString()}</p>
                </div>
                <button onClick={() => handleDelete(contact.id, contact.name)} className="text-error text-xs uppercase font-bold tracking-widest hover:underline">
                  Eliminar
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm bg-surface p-4 rounded border border-outline-variant/20">
                <div><span className="font-bold text-tertiary block mb-1">Email:</span> {contact.email}</div>
                <div><span className="font-bold text-tertiary block mb-1">Teléfono:</span> {contact.phone}</div>
                <div><span className="font-bold text-tertiary block mb-1">Fecha Evento:</span> {contact.date || '-'}</div>
                <div><span className="font-bold text-tertiary block mb-1">Invitados:</span> {contact.guests || '-'}</div>
                <div className="md:col-span-2"><span className="font-bold text-tertiary block mb-1">Servicio:</span> {contact.package || '-'}</div>
              </div>

              {contact.details && (
                <div className="bg-primary-container p-4 rounded text-sm text-on-surface-variant italic border-l-2 border-secondary">
                  "{contact.details}"
                </div>
              )}
            </div>
          </div>
        ))}

        {contacts.length === 0 && (
          <div className="p-8 text-center bg-surface-container rounded-xl border border-outline-variant/30">
            <p className="text-on-surface-variant">No hay mensajes nuevos.</p>
          </div>
        )}
      </div>
    </div>
  )
}
