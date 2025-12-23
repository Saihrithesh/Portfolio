import { motion } from 'framer-motion'

export const Card = ({ 
  children, 
  className = '', 
  variant = 'default',
  hover = true,
  onClick = null,
  ...props 
}) => {
  const baseClasses = 'rounded-xl border transition-all duration-300'

  const variants = {
    default: 'bg-white border-gray-200 dark:bg-gray-800 dark:border-gray-700',
    glass: 'glassmorphism',
    elevated: 'bg-white border-gray-200 dark:bg-gray-800 dark:border-gray-700 shadow-md dark:shadow-lg',
  }

  const hoverClasses = hover ? 'hover:shadow-lg hover:border-primary-300 dark:hover:border-primary-500 cursor-pointer' : ''
  const cardClasses = `${baseClasses} ${variants[variant]} ${hoverClasses} ${className}`

  const motionProps = hover ? {
    whileHover: { y: -4 },
    transition: { duration: 0.2 },
  } : {}

  return (
    <motion.div
      className={cardClasses}
      onClick={onClick}
      {...motionProps}
      {...props}
    >
      {children}
    </motion.div>
  )
}
