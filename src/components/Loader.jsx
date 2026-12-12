import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { site } from '../data.js'

export default function Loader({ onDone }) {
  useEffect(() => { const t = setTimeout(onDone, 1700); return () => clearTimeout(t) }, [onDone])
  return (
    <motion.div className="loader" role="status" aria-label="Loading"
      exit={{ opacity: 0, transition: { duration: 0.7, ease: 'easeInOut' } }}>
      <motion.h1 initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>{site.name}</motion.h1>
      <div className="loader-track"><motion.span initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 1.3, ease: 'easeInOut', delay: 0.2 }} /></div>
    </motion.div>
  )
}
