
import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { X, ExternalLink } from 'lucide-react'

export default function VideoModal({ video, onClose }) {

  
  console.log("VIDEO DATA:", video)
  console.log("VIDEO SOURCE:", video.src)
  console.log("IS INSTAGRAM:", video.src.includes('instagram.com'))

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

  const isInstagram = video.src.includes('instagram.com')

  const instagramUrl = isInstagram
    ? `https://www.instagram.com/reel/${video.src.split('/reel/')[1]?.split('/')[0]}/embed`
    : null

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
      <button
        type="button"
        className="icon-btn close"
        onClick={onClose}
        aria-label="Close video"
      >
        <X size={26} />
      </button>

      <motion.div
        className="player"
        initial={{ y: 40, scale: 0.95, opacity: 0 }}
        animate={{ y: 0, scale: 1, opacity: 1 }}
        exit={{ y: 40, scale: 0.95, opacity: 0 }}
        transition={{ duration: 0.4 }}
        onClick={(e) => e.stopPropagation()}
      >

        {isInstagram ? (
          <iframe
            src={instagramUrl}
            title={video.title}
            width="100%"
            height="600"
            frameBorder="0"
            allowFullScreen
          />
        ) : (
          <video
            src={video.src}
            controls
            autoPlay
            playsInline
            preload="metadata"
            poster={video.image}
          />
        )}

        <a
          className="link-line"
          href={isInstagram ? video.src : video.externalUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          Watch on Instagram <ExternalLink size={16} />
        </a>

      </motion.div>
    </motion.div>
  )
}
