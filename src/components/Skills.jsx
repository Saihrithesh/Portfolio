import { motion } from 'framer-motion'
import { SectionWrapper } from '../bits/SectionWrapper'
import { Card } from '../bits/Card'
import { ProgressBar } from '../bits/ProgressBar'
import { skills } from '../data/projects'

const Skills = () => {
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

  const colorMap = {
    'Frontend': 'bg-blue-500',
    'Backend': 'bg-purple-500',
    'Tools & Others': 'bg-green-500',
  }

  return (
    <SectionWrapper
      id="skills"
      title="Skills & Expertise"
      subtitle="Technologies and tools I work with"
    >
      <motion.div
        className="grid md:grid-cols-3 gap-8"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {skills.map((skillGroup) => (
          <motion.div key={skillGroup.category} variants={itemVariants}>
            <Card variant="elevated" className="h-full">
              <div className="p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div
                    className={`w-12 h-12 rounded-lg ${colorMap[skillGroup.category]} flex items-center justify-center text-white text-xl font-bold`}
                  >
                    {skillGroup.category[0]}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                    {skillGroup.category}
                  </h3>
                </div>

                <div className="space-y-4">
                  {skillGroup.items.map((skill) => (
                    <ProgressBar
                      key={skill.name}
                      label={skill.name}
                      percentage={skill.level}
                      color={colorMap[skillGroup.category]}
                    />
                  ))}
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </motion.div>

      <motion.div
        className="mt-16"
        variants={itemVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <h3 className="text-2xl font-bold mb-8 text-center text-gray-900 dark:text-white">
          Other Technologies
        </h3>
        <div className="flex flex-wrap gap-4 justify-center">
          {['JavaScript', 'TypeScript', 'Python', 'SQL', 'REST API', 'GraphQL', 'Redux', 'Webpack', 'Git', 'Linux', 'Docker', 'AWS'].map((tech) => (
            <motion.div
              key={tech}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <div className="px-6 py-3 rounded-full bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 font-medium text-gray-900 dark:text-white hover:border-primary-500 dark:hover:border-primary-400 transition-colors cursor-default">
                {tech}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </SectionWrapper>
  )
}

export default Skills
