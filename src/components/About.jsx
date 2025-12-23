import { motion } from 'framer-motion'
import { SectionWrapper } from '../bits/SectionWrapper'
import { Card } from '../bits/Card'

const About = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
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
      id="about"
      title="About Me"
      subtitle="Get to know me better and learn about my journey in tech"
    >
      <motion.div
        className="grid md:grid-cols-2 gap-12 items-center"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <motion.div variants={itemVariants}>
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-primary-400 to-cyan-400 rounded-xl blur-lg opacity-30"></div>
            <img
              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop"
              alt="Profile"
              className="relative w-full rounded-xl object-cover"
            />
          </div>
        </motion.div>

        <motion.div variants={containerVariants} className="space-y-6">
          <motion.p
            variants={itemVariants}
            className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed"
          >
            I&apos;m a passionate full-stack developer with 5+ years of experience in building beautiful, scalable web applications. My journey in tech started with curiosity and has evolved into a career dedicated to creating exceptional digital experiences.
          </motion.p>

          <motion.p
            variants={itemVariants}
            className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed"
          >
            I specialize in modern web technologies, with a focus on React, Node.js, and cloud architectures. I believe in writing clean, maintainable code and staying updated with the latest industry trends.
          </motion.p>

          <motion.div variants={itemVariants} className="grid grid-cols-2 gap-4">
            <Card variant="glass">
              <div className="p-4 text-center">
                <div className="text-3xl font-bold gradient-text mb-2">50+</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Projects Completed</div>
              </div>
            </Card>

            <Card variant="glass">
              <div className="p-4 text-center">
                <div className="text-3xl font-bold gradient-text mb-2">5+</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Years Experience</div>
              </div>
            </Card>

            <Card variant="glass">
              <div className="p-4 text-center">
                <div className="text-3xl font-bold gradient-text mb-2">100+</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Happy Clients</div>
              </div>
            </Card>

            <Card variant="glass">
              <div className="p-4 text-center">
                <div className="text-3xl font-bold gradient-text mb-2">15+</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Team Members</div>
              </div>
            </Card>
          </motion.div>

          <motion.div variants={itemVariants} className="space-y-3">
            <div>
              <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Education</h4>
              <p className="text-gray-600 dark:text-gray-400">
                Bachelor of Science in Computer Science
                <br />
                University Name, 2018
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Interests</h4>
              <p className="text-gray-600 dark:text-gray-400">
                Web Development, UI/UX Design, Open Source, Machine Learning
              </p>
            </div>
          </motion.div>
        </motion.div>
      </motion.div>
    </SectionWrapper>
  )
}

export default About
