import { motion } from 'framer-motion'
export default function PageTransition({ children }) {
  return (
    <motion.div className="page"
      initial={{ opacity: 0, y: 28, filter: 'blur(8px)' }}
      animate={{ opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } }}
      exit={{ opacity: 0, y: -18, filter: 'blur(8px)', transition: { duration: 0.35 } }}>
      {children}
    </motion.div>
  )
}
