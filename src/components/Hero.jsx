import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { ArrowRight, Zap } from 'lucide-react'

export default function Hero() {
  const [displayedText, setDisplayedText] = useState('')
  const fullText = 'Empowering Your Digital World'
  
  useEffect(() => {
    let index = 0
    const interval = setInterval(() => {
      if (index < fullText.length) {
        setDisplayedText(fullText.slice(0, index + 1))
        index++
      } else {
        clearInterval(interval)
      }
    }, 50)
    return () => clearInterval(interval)
  }, [])

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.3 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{
            top: ['0%', '100%'],
            left: ['0%', '50%'],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            repeatType: 'reverse',
          }}
          className="absolute w-96 h-96 bg-gradient-to-r from-cyan-500/10 to-transparent rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            top: ['50%', '0%'],
            right: ['0%', '50%'],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            repeatType: 'reverse',
          }}
          className="absolute w-96 h-96 bg-gradient-to-l from-orange-500/10 to-transparent rounded-full blur-3xl"
        />
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 max-w-4xl mx-auto px-4 text-center"
      >
        <motion.div variants={itemVariants} className="mb-6 inline-block">
          <div className="flex items-center gap-2 px-4 py-2 rounded-full border border-cyan-500/50 bg-cyan-500/10 w-fit mx-auto">
            <Zap size={16} className="text-cyan-400" />
            <span className="text-cyan-400 text-sm font-semibold">Welcome to the Future</span>
          </div>
        </motion.div>

        <motion.h1 variants={itemVariants} className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
          <span className="text-glow">{displayedText}</span>
          <motion.span
            animate={{ opacity: [1, 0] }}
            transition={{ duration: 0.7, repeat: Infinity }}
            className="text-cyan-400 ml-2"
          >
            |
          </motion.span>
        </motion.h1>

        <motion.p
          variants={itemVariants}
          className="text-xl md:text-2xl text-gray-300 mb-12 leading-relaxed max-w-3xl mx-auto"
        >
          From fiber optic installation to 3D printing innovation. Complete IT solutions 
          designed for the modern industrial landscape.
        </motion.p>

        <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 justify-center">
          <motion.button
            whileHover={{
              scale: 1.05,
              boxShadow: '0 0 30px rgba(34, 211, 238, 0.6)',
            }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-gradient-cyan text-slate-950 font-bold rounded-lg flex items-center justify-center gap-2 group"
          >
            Consult Now
            <motion.span
              animate={{ x: [0, 5, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              <ArrowRight size={20} />
            </motion.span>
          </motion.button>

          <motion.button
            whileHover={{
              scale: 1.05,
              borderColor: '#06b6d4',
              boxShadow: '0 0 20px rgba(34, 211, 238, 0.3)',
            }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 border-2 border-cyan-500/50 text-cyan-400 font-bold rounded-lg transition-all"
          >
            View Services
          </motion.button>
        </motion.div>

        {/* Floating card animation */}
        <motion.div
          animate={{
            y: [0, -20, 0],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="mt-16 grid grid-cols-3 gap-4 max-w-md mx-auto text-sm"
        >
          <div className="p-4 rounded-lg bg-slate-800/50 border border-cyan-500/20">
            <div className="font-bold text-cyan-400">500+</div>
            <div className="text-gray-400">Projects</div>
          </div>
          <div className="p-4 rounded-lg bg-slate-800/50 border border-cyan-500/20">
            <div className="font-bold text-cyan-400">98%</div>
            <div className="text-gray-400">Uptime</div>
          </div>
          <div className="p-4 rounded-lg bg-slate-800/50 border border-cyan-500/20">
            <div className="font-bold text-cyan-400">24/7</div>
            <div className="text-gray-400">Support</div>
          </div>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
      >
        <div className="w-6 h-10 border-2 border-cyan-400/50 rounded-full flex justify-center">
          <motion.div className="w-1 h-2 bg-cyan-400 rounded-full mt-2" />
        </div>
      </motion.div>
    </section>
  )
}
