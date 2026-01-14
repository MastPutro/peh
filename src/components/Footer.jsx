import { motion } from 'framer-motion'
import { Heart } from 'lucide-react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-slate-700/50 bg-slate-950/50 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12"
        >
          {/* Brand Column */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-gradient-cyan rounded-lg flex items-center justify-center font-bold text-slate-950">
                IB
              </div>
              <span className="text-lg font-bold text-cyan-400">
                IboyIndustries
              </span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Empowering businesses with cutting-edge IT solutions and industrial technology.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-white mb-4">Services</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>
                <motion.a
                  href="#services"
                  whileHover={{ x: 5, color: '#06b6d4' }}
                  className="transition-colors"
                >
                  Fiber Optic Solutions
                </motion.a>
              </li>
              <li>
                <motion.a
                  href="#services"
                  whileHover={{ x: 5, color: '#06b6d4' }}
                  className="transition-colors"
                >
                  Security Systems
                </motion.a>
              </li>
              <li>
                <motion.a
                  href="#services"
                  whileHover={{ x: 5, color: '#06b6d4' }}
                  className="transition-colors"
                >
                  Device Repair
                </motion.a>
              </li>
              <li>
                <motion.a
                  href="#services"
                  whileHover={{ x: 5, color: '#06b6d4' }}
                  className="transition-colors"
                >
                  3D Printing
                </motion.a>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-bold text-white mb-4">Company</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>
                <motion.a
                  href="#about"
                  whileHover={{ x: 5, color: '#06b6d4' }}
                  className="transition-colors"
                >
                  About Us
                </motion.a>
              </li>
              <li>
                <motion.a
                  href="#services"
                  whileHover={{ x: 5, color: '#06b6d4' }}
                  className="transition-colors"
                >
                  Our Services
                </motion.a>
              </li>
              <li>
                <motion.a
                  href="#contact"
                  whileHover={{ x: 5, color: '#06b6d4' }}
                  className="transition-colors"
                >
                  Contact
                </motion.a>
              </li>
              <li>
                <motion.a
                  href="#"
                  whileHover={{ x: 5, color: '#06b6d4' }}
                  className="transition-colors"
                >
                  Privacy Policy
                </motion.a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-bold text-white mb-4">Connect With Us</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>📧 info@iboyindustries.com</li>
              <li>📱 +1 (555) 123-4567</li>
              <li>📍 Tech Park, Innovation City</li>
            </ul>
          </div>
        </motion.div>

        {/* Divider */}
        <div className="border-t border-slate-700/50 my-8" />

        {/* Bottom Section */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row justify-between items-center text-gray-400 text-sm"
        >
          <p>
            © {currentYear} IboyIndustries. All rights reserved.
          </p>
          <p className="flex items-center gap-1 mt-4 md:mt-0">
            Made with{' '}
            <motion.span
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              <Heart size={16} className="text-red-500 fill-red-500" />
            </motion.span>{' '}
            by IboyIndustries Team
          </p>
        </motion.div>
      </div>
    </footer>
  )
}
