
import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { X, ExternalLink } from 'lucide-react'

export default function VideoModal({ video, onClose }) {

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }

    document.addEventListener('keydown', handleKeyDown)
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
    }
  }, [onClose])

  return (
    <motion.div
      className="overlay"
      role="dialog"
      aria-modal="true"
      aria-label={video.title}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >

      {/* Close Button */}
      <button
        type="button"
        className="icon-btn close"
        onClick={(e) => {
          e.stopPropagation()
          onClose()
        }}
        aria-label="Close video"
      >
        <X size={26} />
      </button>

      {/* Video Player */}
      <motion.div
        className="player"
        initial={{ y: 40, scale: 0.95, opacity: 0 }}
        animate={{ y: 0, scale: 1, opacity: 1 }}
        exit={{ y: 40, scale: 0.95, opacity: 0 }}
        transition={{ duration: 0.4 }}
        onClick={(e) => e.stopPropagation()}
      >
        <video
          src={video.src}
          controls
          autoPlay
          playsInline
          poster={video.thumb}
        />

        <a
          className="link-line"
          href={video.externalUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          Watch on Instagram <ExternalLink size={16} />
        </a>
      </motion.div>
    </motion.div>
  )
}
