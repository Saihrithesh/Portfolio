import { motion, AnimatePresence } from 'framer-motion'
import { FiArrowUp } from 'react-icons/fi'
import { useScrollTop } from '../hooks/useScrollTop'
import { Button } from '../bits/Button'

const ScrollToTop = () => {
  const { isVisible, scrollToTop } = useScrollTop()

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className="fixed bottom-8 right-8 z-40"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          transition={{ duration: 0.3 }}
        >
          <Button
            onClick={scrollToTop}
            variant="primary"
            size="lg"
            className="rounded-full p-3 w-12 h-12 flex items-center justify-center shadow-lg-glow hover:shadow-2xl"
            aria-label="Scroll to top"
          >
            <FiArrowUp size={24} />
          </Button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default ScrollToTop
