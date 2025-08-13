import { motion } from "motion/react"
import { useState } from "react"
// import emailjs from '@emailjs/browser' // Uncomment when setting up EmailJS

const EmailForm = () => {
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    try {
      // For now, we'll use a mailto link as a simple solution
      // This opens the user's email client with pre-filled content
      const subject = encodeURIComponent('Forespørsel om russelåt')
      const body = encodeURIComponent(`Hei!\n\nJeg vil gjerne få tilbud på en russelåt.\n\nMin e-post: ${email}\n\nMelding:\n${message}\n\nMvh`)
      const mailtoLink = `mailto:gruvibeats@gmail.com?subject=${subject}&body=${body}`
      
      window.open(mailtoLink)
      
      // Reset form
      setEmail('')
      setMessage('')
      alert('Din e-postklient åpnes nå. Send e-posten for å sende din forespørsel til oss!')
      
      // Uncomment below and set up EmailJS for direct sending (requires EmailJS account setup)
      /*
      const serviceId = 'YOUR_SERVICE_ID' // Replace with your EmailJS service ID
      const templateId = 'YOUR_TEMPLATE_ID' // Replace with your EmailJS template ID
      const publicKey = 'YOUR_PUBLIC_KEY' // Replace with your EmailJS public key
      
      const templateParams = {
        from_email: email,
        to_email: 'gruvibeats@gmail.com',
        message: message,
        from_name: email.split('@')[0],
      }

      await emailjs.send(serviceId, templateId, templateParams, publicKey)
      */
      
    } catch (error) {
      console.error('Error:', error)
      alert('Beklager, det oppstod en feil. Du kan sende direkte til gruvibeats@gmail.com')
    } finally {
      setIsSubmitting(false)
    }
  }

return (
    <motion.div
        className='mb-12 bg-white/10 backdrop-blur-sm rounded-lg p-6'
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.7 }}
    >
        <h3 className='text-2xl font-bold mb-4 text-center'>
            Send oss en DM på{' '}
            <a
                href="https://www.instagram.com/gruvi_beats/"
                className="font-extrabold underline"
            >
                insta
            </a>{' '}
            eller...
        </h3>
        <p className='text-gray-300 mb-6 text-center'>
            Send oss en melding så kontakter vi deg for å diskutere ditt prosjekt
        </p>
        
        <form onSubmit={handleSubmit} className='space-y-4'>
            <div>
                <input
                    type="email"
                    id="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className='w-full px-4 py-2 rounded-lg bg-white/10 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-white/50'
                    placeholder='din@epost.no'
                />
            </div>
            
            <div>
                <textarea
                    id="message"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    required
                    rows={4}
                    className='w-full px-4 py-2 rounded-lg bg-white/10   text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-white/50 resize-none'
                    placeholder='Fortell oss kort om din russegruppe, og hva slags låt dere ønsker'
                />
            </div>
            
            <button
                type="submit"
                disabled={isSubmitting}
                className='w-full bg-white text-black py-3 px-6 rounded-lg font-semibold hover:bg-gray-200 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed'
            >
                {isSubmitting ? 'Sender...' : 'Send forespørsel'}
            </button>
        </form>
    </motion.div>
)
}

export default EmailForm
