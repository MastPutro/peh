import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'
import { Mail, Phone, MapPin, Send, MessageCircle } from 'lucide-react'
import { useState } from 'react'

export default function Contact() {
  const { ref, inView } = useInView({
    threshold: 0.2,
    triggerOnce: true,
  })

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    service: '',
    message: '',
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Form submission logic here
    console.log('Form submitted:', formData)
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: 'easeOut',
      },
    },
  }

  return (
    <section
      id="contact"
      ref={ref}
      className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
    >
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <h2 className="text-4xl md:text-5xl font-bold mb-4">
          Get in <span className="text-glow">Touch</span>
        </h2>
        <p className="text-gray-400 text-lg max-w-2xl mx-auto">
          Ready to transform your business? Reach out to us today
        </p>
      </motion.div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
        className="grid grid-cols-1 lg:grid-cols-2 gap-12"
      >
        {/* Contact Info */}
        <motion.div variants={itemVariants} className="space-y-8">
          <h3 className="text-2xl font-bold text-white mb-8">Contact Information</h3>

          {[
            {
              icon: Phone,
              title: 'WhatsApp',
              content: '+1 (555) 123-4567',
              color: 'text-green-400',
              bg: 'from-green-500/10',
            },
            {
              icon: Mail,
              title: 'Email',
              content: 'info@iboyindustries.com',
              color: 'text-cyan-400',
              bg: 'from-cyan-500/10',
            },
            {
              icon: MapPin,
              title: 'Location',
              content: '123 Tech Park, Innovation City, IC 12345',
              color: 'text-orange-400',
              bg: 'from-orange-500/10',
            },
          ].map((contact, index) => {
            const IconComponent = contact.icon
            return (
              <motion.div
                key={index}
                whileHover={{ x: 10 }}
                className={`p-6 rounded-lg bg-gradient-to-r ${contact.bg} to-transparent border border-slate-700/50 transition-all`}
              >
                <div className="flex items-start gap-4">
                  <motion.div
                    whileHover={{ scale: 1.2, rotate: 10 }}
                    className="w-12 h-12 rounded-lg flex items-center justify-center bg-slate-800/50"
                  >
                    <IconComponent size={24} className={contact.color} />
                  </motion.div>
                  <div>
                    <h4 className="text-lg font-semibold text-white mb-1">
                      {contact.title}
                    </h4>
                    <p className="text-gray-300">{contact.content}</p>
                  </div>
                </div>
              </motion.div>
            )
          })}

          {/* Quick Actions */}
          <motion.div className="pt-4 space-y-3">
            <motion.button
              whileHover={{
                scale: 1.05,
                boxShadow: '0 0 20px rgba(34, 211, 238, 0.5)',
              }}
              whileTap={{ scale: 0.95 }}
              className="w-full py-3 bg-gradient-cyan text-slate-950 font-bold rounded-lg flex items-center justify-center gap-2"
            >
              <MessageCircle size={20} />
              Message on WhatsApp
            </motion.button>
            <motion.button
              whileHover={{
                scale: 1.05,
                borderColor: '#06b6d4',
              }}
              whileTap={{ scale: 0.95 }}
              className="w-full py-3 border-2 border-cyan-500/50 text-cyan-400 font-bold rounded-lg"
            >
              Send Email
            </motion.button>
          </motion.div>
        </motion.div>

        {/* Contact Form */}
        <motion.div variants={itemVariants}>
          <motion.form
            onSubmit={handleSubmit}
            className="p-8 rounded-xl bg-gradient-to-br from-slate-800/50 to-slate-900/30 border border-slate-700/50"
          >
            <div className="space-y-5">
              {/* Name Field */}
              <motion.div
                whileFocus={{ scale: 1.02 }}
                className="relative"
              >
                <label className="block text-sm font-semibold text-gray-300 mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg bg-slate-800/50 border border-slate-700/50 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 transition-all"
                  placeholder="John Doe"
                />
              </motion.div>

              {/* Email Field */}
              <motion.div
                whileFocus={{ scale: 1.02 }}
                className="relative"
              >
                <label className="block text-sm font-semibold text-gray-300 mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg bg-slate-800/50 border border-slate-700/50 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 transition-all"
                  placeholder="john@example.com"
                />
              </motion.div>

              {/* Service Dropdown */}
              <motion.div
                whileFocus={{ scale: 1.02 }}
                className="relative"
              >
                <label className="block text-sm font-semibold text-gray-300 mb-2">
                  Service Required
                </label>
                <select
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg bg-slate-800/50 border border-slate-700/50 text-white focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 transition-all"
                >
                  <option value="">Select a service</option>
                  <option value="fiber">Fiber Optic Solutions</option>
                  <option value="security">Security Systems</option>
                  <option value="repair">Device Repair</option>
                  <option value="3d">3D Printing</option>
                </select>
              </motion.div>

              {/* Message Field */}
              <motion.div
                whileFocus={{ scale: 1.02 }}
                className="relative"
              >
                <label className="block text-sm font-semibold text-gray-300 mb-2">
                  Message
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="4"
                  className="w-full px-4 py-3 rounded-lg bg-slate-800/50 border border-slate-700/50 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 transition-all resize-none"
                  placeholder="Tell us about your needs..."
                />
              </motion.div>

              {/* Submit Button */}
              <motion.button
                type="submit"
                whileHover={{
                  scale: 1.05,
                  boxShadow: '0 0 30px rgba(34, 211, 238, 0.6)',
                }}
                whileTap={{ scale: 0.95 }}
                className="w-full py-3 bg-gradient-cyan text-slate-950 font-bold rounded-lg flex items-center justify-center gap-2 group"
              >
                Send Message
                <motion.span
                  animate={{ x: [0, 5, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  <Send size={18} />
                </motion.span>
              </motion.button>
            </div>
          </motion.form>
        </motion.div>
      </motion.div>
    </section>
  )
}
