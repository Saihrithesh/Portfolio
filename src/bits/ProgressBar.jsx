import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

export const ProgressBar = ({ 
  label, 
  percentage = 0, 
  color = 'bg-primary-500',
}) => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  return (
    <div ref={ref} className="mb-6">
      <div className="flex justify-between items-center mb-2">
        <label className="font-semibold text-gray-900 dark:text-gray-100">
          {label}
        </label>
        <span className="text-sm font-medium text-gray-600 dark:text-gray-400">
          {inView ? Math.round(percentage) : 0}%
        </span>
      </div>
      <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
        <motion.div
          className={`h-full ${color} rounded-full`}
          initial={{ width: 0 }}
          animate={inView ? { width: `${percentage}%` } : { width: 0 }}
          transition={{ duration: 1, ease: 'easeOut' }}
        />
      </div>
    </div>
  )
}
