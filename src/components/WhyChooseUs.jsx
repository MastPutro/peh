import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'
import { CheckCircle2, Clock, Award, Zap } from 'lucide-react'

const reasons = [
  {
    icon: Clock,
    title: 'Fast Response Time',
    description: 'We prioritize your needs with rapid response and minimal downtime for critical services.',
    color: 'text-cyan-400',
  },
  {
    icon: Award,
    title: 'Certified Technicians',
    description: 'Our team consists of industry-certified professionals with years of hands-on experience.',
    color: 'text-orange-400',
  },
  {
    icon: Zap,
    title: 'High-Tech Equipment',
    description: 'We utilize the latest tools and technology to ensure optimal performance and reliability.',
    color: 'text-blue-400',
  },
]

export default function WhyChooseUs() {
  const { ref, inView } = useInView({
    threshold: 0.2,
    triggerOnce: true,
  })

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
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.6,
        ease: 'easeOut',
      },
    },
  }

  return (
    <section
      id="about"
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
          Why <span className="text-glow">Choose Us</span>
        </h2>
        <p className="text-gray-400 text-lg max-w-2xl mx-auto">
          Backed by expertise, innovation, and an unwavering commitment to excellence
        </p>
      </motion.div>

      {/* Reasons Grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
        className="grid grid-cols-1 md:grid-cols-3 gap-8"
      >
        {reasons.map((reason, index) => {
          const IconComponent = reason.icon
          return (
            <motion.div key={index} variants={itemVariants}>
              <motion.div
                whileHover={{
                  y: -10,
                  boxShadow: '0 0 30px rgba(34, 211, 238, 0.2)',
                }}
                className="p-8 rounded-xl bg-gradient-to-br from-slate-800/50 to-slate-900/30 border border-slate-700/50 h-full transition-all"
              >
                {/* Icon with glow */}
                <motion.div
                  whileHover={{ scale: 1.15, rotate: 5 }}
                  className={`w-16 h-16 rounded-lg flex items-center justify-center mb-6 bg-slate-800/70`}
                >
                  <IconComponent size={32} className={reason.color} />
                </motion.div>

                {/* Content */}
                <h3 className="text-2xl font-bold mb-3 text-white">
                  {reason.title}
                </h3>
                <p className="text-gray-300 leading-relaxed">
                  {reason.description}
                </p>

                {/* Accent line */}
                <motion.div
                  initial={{ width: 0 }}
                  animate={inView ? { width: '3rem' } : {}}
                  transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
                  className={`h-1 mt-6 rounded-full`}
                  style={{
                    background: reason.color.includes('cyan')
                      ? 'linear-gradient(90deg, #06b6d4, transparent)'
                      : reason.color.includes('orange')
                        ? 'linear-gradient(90deg, #f97316, transparent)'
                        : 'linear-gradient(90deg, #3b82f6, transparent)',
                  }}
                />
              </motion.div>
            </motion.div>
          )
        })}
      </motion.div>

      {/* Stats Section */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6"
      >
        {[
          { stat: '500+', label: 'Projects Completed' },
          { stat: '150+', label: 'Happy Clients' },
          { stat: '10+', label: 'Years Experience' },
          { stat: '24/7', label: 'Support Available' },
        ].map((item, index) => (
          <motion.div
            key={index}
            initial={{ scale: 0.5, opacity: 0 }}
            animate={inView ? { scale: 1, opacity: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
            className="text-center p-6 rounded-lg bg-gradient-to-br from-slate-800/30 to-slate-900/30 border border-cyan-500/20"
          >
            <motion.div className="text-3xl md:text-4xl font-bold text-cyan-400 mb-2">
              {item.stat}
            </motion.div>
            <div className="text-gray-400 text-sm">{item.label}</div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}
