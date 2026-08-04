import { motion } from 'framer-motion';
import { FaCode, FaDatabase, FaTools, FaShieldAlt, FaLayerGroup } from 'react-icons/fa';
import { skills } from '../data/resumeData';
import './Skills.css';

const categoryIcons = {
  'Programming Languages': FaCode,
  'Databases': FaDatabase,
  'Tools': FaTools,
  'Cybersecurity': FaShieldAlt,
  'Foundational Skills': FaLayerGroup,
};

const Skills = () => {
  return (
    <section className="skills section" id="skills">
      <div className="container">
        <div className="section-header">
          <motion.span
            className="section-label"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            // Technical Arsenal
          </motion.span>
          <motion.h2
            className="section-title"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            skills.list()
          </motion.h2>
          <motion.p
            className="section-subtitle"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            Technologies and tools I work with
          </motion.p>
        </div>

        <div className="skills__grid">
          {skills && Object.entries(skills).map(([category, items], i) => {
            const Icon = categoryIcons[category] || FaCode;
            return (
              <motion.div
                key={category}
                className="skills__card glass-card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 + i * 0.08 }}
              >
                <div className="skills__card-header">
                  <Icon size={24} className="skills__icon" />
                  <h3 className="skills__card-title">{category}</h3>
                </div>
                <div className="skills__card-items">
                  {items.map((skill) => (
                    <span key={skill} className="skills__tag">
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;
