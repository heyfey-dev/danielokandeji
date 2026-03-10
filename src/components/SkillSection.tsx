import React, { Children } from 'react'
import { motion } from 'framer-motion'
import { skills } from '../data/skills'
const containerVariants = {
  hidden: {
    opacity: 0,
  },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
    },
  },
}
const itemVariants = {
  hidden: {
    opacity: 0,
    y: 20,
  },
  visible: {
    opacity: 1,
    y: 0,
  },
}
export function SkillsSection() {
  return (
    <section
      id="skills"
      className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-zinc-50 dark:bg-zinc-900/50"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{
            opacity: 0,
            y: 20,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: 0.5,
          }}
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-zinc-900 dark:text-white mb-4">
            Skills & Technologies
          </h2>
          <div className="w-20 h-1 bg-emerald-500 mb-4" />
          <p className="text-lg text-zinc-600 dark:text-zinc-400 mb-12 max-w-2xl">
            Here are the technologies and tools I work with to bring ideas to
            life.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
          }}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4"
        >
          {skills.map((skill) => (
            <motion.div
              key={skill.name}
              variants={itemVariants}
              className="group p-4 bg-white dark:bg-zinc-800 rounded-xl border border-zinc-200 dark:border-zinc-700 hover:border-emerald-500/50 dark:hover:border-emerald-500/50 transition-colors"
            >
              <div className="text-center">
                <div className="w-12 h-12 mx-auto mb-3 rounded-lg bg-zinc-100 dark:bg-zinc-700 flex items-center justify-center group-hover:bg-emerald-500/10 transition-colors">
                  <span className="text-2xl">
                    {skill.category === 'frontend' && '⚛️'}
                    {skill.category === 'backend' && '🔧'}
                    {skill.category === 'tools' && '🛠️'}
                  </span>
                </div>
                <p className="text-sm font-medium text-zinc-900 dark:text-white">
                  {skill.name}
                </p>
                <p className="text-xs text-zinc-500 dark:text-zinc-500 capitalize mt-1">
                  {skill.category}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
