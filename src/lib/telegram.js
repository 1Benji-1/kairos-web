export async function sendTelegramNotification(formData) {
  const botToken = import.meta.env.VITE_TELEGRAM_BOT_TOKEN
  const chatId = import.meta.env.VITE_TELEGRAM_CHAT_ID

  if (!botToken || !chatId) return

  const text = `🎉 *NUEVA SOLICITUD DE EVENTO* 🎉\n\n👤 *Nombre:* ${formData.name}\n📧 *Email:* ${formData.email}\n📱 *Teléfono:* ${formData.phone}\n📅 *Fecha:* ${formData.date || '-'}\n👥 *Invitados:* ${formData.guests || '-'}\n💍 *Servicio:* ${formData.package || '-'}\n\n📝 *Visión:*\n${formData.details || 'Sin detalles'}`

  try {
    await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: chatId,
        text: text,
        parse_mode: 'Markdown'
      })
    })
  } catch (error) {
    console.error(error)
  }
}
