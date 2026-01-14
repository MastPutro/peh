import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'
import { Zap, Camera, Smartphone, Package, ArrowRight } from 'lucide-react'

const services = [
  {
    id: 1,
    icon: Zap,
    title: 'Fiber Optic Solutions',
    description: 'Professional installation and repair of high-speed fiber optic cables for seamless connectivity.',
    color: 'from-cyan-500/20 to-cyan-600/10',
    borderColor: 'border-cyan-500/50',
  },
  {
    id: 2,
    icon: Camera,
    title: 'Security Systems',
    description: 'State-of-the-art CCTV installation and maintenance for comprehensive surveillance coverage.',
    color: 'from-blue-500/20 to-blue-600/10',
    borderColor: 'border-blue-500/50',
  },
  {
    id: 3,
    icon: Smartphone,
    title: 'Device Repair Center',
    description: 'Expert repair services for smartphones, laptops, PCs, and all your electronic devices.',
    color: 'from-orange-500/20 to-orange-600/10',
    borderColor: 'border-orange-500/50',
  },
  {
    id: 4,
    icon: Package,
    title: '3D Printing Lab',
    description: 'Custom 3D printing services with cutting-edge technology for prototyping and production.',
    color: 'from-purple-500/20 to-purple-600/10',
    borderColor: 'border-purple-500/50',
  },
]

export default function Services() {
  const { ref, inView } = useInView({
    threshold: 0.1,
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
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: 'easeOut',
      },
    },
  }

  const cardHoverVariants = {
    initial: { y: 0 },
    hover: {
      y: -10,
      transition: { duration: 0.3 },
    },
  }

  return (
    <section
      id="services"
      ref={ref}
      className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative"
    >
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <h2 className="text-4xl md:text-5xl font-bold mb-4">
          Our <span className="text-glow">Services</span>
        </h2>
        <p className="text-gray-400 text-lg max-w-2xl mx-auto">
          Comprehensive solutions tailored to meet your industrial and technological needs
        </p>
      </motion.div>

      {/* Services Grid */}
      <motion.div
        ref={ref}
        variants={containerVariants}
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {services.map((service) => {
          const IconComponent = service.icon
          return (
            <motion.div
              key={service.id}
              variants={itemVariants}
              whileHover="hover"
              initial="initial"
              className="group relative"
            >
              {/* Card Container */}
              <motion.div
                variants={cardHoverVariants}
                className={`h-full p-6 rounded-xl backdrop-blur-sm bg-gradient-to-br ${service.color} border ${service.borderColor} transition-all duration-300 cursor-pointer overflow-hidden`}
              >
                {/* Animated border effect on hover */}
                <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                  <div className="absolute inset-0 rounded-xl" style={{
                    background: `linear-gradient(90deg, transparent, rgba(34, 211, 238, 0.2), transparent)`,
                    animation: 'shimmer 2s infinite',
                  }} />
                </div>

                <div className="relative z-10">
                  {/* Icon */}
                  <motion.div
                    whileHover={{ scale: 1.2, rotate: 10 }}
                    className="w-14 h-14 rounded-lg bg-slate-800/50 flex items-center justify-center mb-4 group-hover:shadow-cyan-glow transition-all"
                  >
                    <IconComponent size={28} className="text-cyan-400" />
                  </motion.div>

                  {/* Title */}
                  <h3 className="text-xl font-bold mb-3 text-white">
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p className="text-gray-300 text-sm mb-4 leading-relaxed">
                    {service.description}
                  </p>

                  {/* Learn More Link */}
                  <motion.div
                    className="flex items-center gap-2 text-cyan-400 font-semibold text-sm group-hover:gap-3 transition-all"
                    whileHover={{ x: 5 }}
                  >
                    Learn More
                    <ArrowRight size={16} />
                  </motion.div>
                </div>
              </motion.div>
            </motion.div>
          )
        })}
      </motion.div>

      <style>{`
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
      `}</style>
    </section>
  )
}
