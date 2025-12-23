import { useState } from 'react'
import { motion } from 'framer-motion'
import { FiSend, FiCheck } from 'react-icons/fi'
import { SectionWrapper } from '../bits/SectionWrapper'
import { Button } from '../bits/Button'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  })
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [errors, setErrors] = useState({})

  const validateForm = () => {
    const newErrors = {}
    if (!formData.name.trim()) newErrors.name = 'Name is required'
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email'
    }
    if (!formData.message.trim()) newErrors.message = 'Message is required'
    return newErrors
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }))
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const newErrors = validateForm()

    if (Object.keys(newErrors).length === 0) {
      setIsSubmitted(true)
      setFormData({ name: '', email: '', message: '' })
      setTimeout(() => setIsSubmitted(false), 4000)
    } else {
      setErrors(newErrors)
    }
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8 },
    },
  }

  return (
    <SectionWrapper
      id="contact"
      title="Get In Touch"
      subtitle="Have a project in mind? Let's work together and create something amazing"
    >
      <motion.div
        className="max-w-2xl mx-auto"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <motion.form
          onSubmit={handleSubmit}
          className="space-y-6"
          variants={containerVariants}
        >
          <motion.div variants={itemVariants}>
            <label htmlFor="name" className="block text-sm font-medium text-gray-900 dark:text-white mb-2">
              Full Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className={`w-full px-4 py-3 rounded-lg bg-gray-50 dark:bg-gray-800 border-2 transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent ${
                errors.name
                  ? 'border-red-500'
                  : 'border-gray-200 dark:border-gray-700'
              }`}
              placeholder="Your name"
            />
            {errors.name && (
              <p className="text-red-500 text-sm mt-1">{errors.name}</p>
            )}
          </motion.div>

          <motion.div variants={itemVariants}>
            <label htmlFor="email" className="block text-sm font-medium text-gray-900 dark:text-white mb-2">
              Email Address
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className={`w-full px-4 py-3 rounded-lg bg-gray-50 dark:bg-gray-800 border-2 transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent ${
                errors.email
                  ? 'border-red-500'
                  : 'border-gray-200 dark:border-gray-700'
              }`}
              placeholder="your@email.com"
            />
            {errors.email && (
              <p className="text-red-500 text-sm mt-1">{errors.email}</p>
            )}
          </motion.div>

          <motion.div variants={itemVariants}>
            <label htmlFor="message" className="block text-sm font-medium text-gray-900 dark:text-white mb-2">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              rows="5"
              className={`w-full px-4 py-3 rounded-lg bg-gray-50 dark:bg-gray-800 border-2 transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none ${
                errors.message
                  ? 'border-red-500'
                  : 'border-gray-200 dark:border-gray-700'
              }`}
              placeholder="Tell me about your project..."
            />
            {errors.message && (
              <p className="text-red-500 text-sm mt-1">{errors.message}</p>
            )}
          </motion.div>

          <motion.div variants={itemVariants}>
            <Button
              type="submit"
              variant="primary"
              size="lg"
              className="w-full"
              disabled={isSubmitted}
            >
              {isSubmitted ? (
                <>
                  <FiCheck /> Message Sent!
                </>
              ) : (
                <>
                  <FiSend /> Send Message
                </>
              )}
            </Button>
          </motion.div>
        </motion.form>

        <motion.div
          className="mt-12 grid md:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.div
            className="text-center p-6 rounded-lg bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700"
            variants={itemVariants}
          >
            <div className="text-2xl mb-2">📧</div>
            <h4 className="font-semibold text-gray-900 dark:text-white mb-1">Email</h4>
            <a
              href="mailto:hello@example.com"
              className="text-primary-500 hover:text-primary-600 transition-colors"
            >
              hello@example.com
            </a>
          </motion.div>

          <motion.div
            className="text-center p-6 rounded-lg bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700"
            variants={itemVariants}
          >
            <div className="text-2xl mb-2">📱</div>
            <h4 className="font-semibold text-gray-900 dark:text-white mb-1">Phone</h4>
            <a
              href="tel:+1234567890"
              className="text-primary-500 hover:text-primary-600 transition-colors"
            >
              +1 (234) 567-890
            </a>
          </motion.div>

          <motion.div
            className="text-center p-6 rounded-lg bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700"
            variants={itemVariants}
          >
            <div className="text-2xl mb-2">📍</div>
            <h4 className="font-semibold text-gray-900 dark:text-white mb-1">Location</h4>
            <p className="text-gray-600 dark:text-gray-400">
              San Francisco, CA
            </p>
          </motion.div>
        </motion.div>
      </motion.div>
    </SectionWrapper>
  )
}

export default Contact
