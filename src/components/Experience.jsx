import { motion } from 'framer-motion';
import { FaBriefcase, FaCalendarAlt, FaMapMarkerAlt } from 'react-icons/fa';
import { internships } from '../data/resumeData';
import './Experience.css';

const Experience = () => {
  return (
    <section className="experience section" id="experience">
      <div className="container">
        <div className="section-header">
          <motion.span
            className="section-label"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            // Work Experience
          </motion.span>
          <motion.h2
            className="section-title"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            experience.log()
          </motion.h2>
        </div>

        <div className="experience__timeline">
          <div className="experience__line" />
          {internships.map((intern, i) => (
            <motion.div
              key={i}
              className={`experience__item ${i % 2 === 0 ? 'experience__item--left' : 'experience__item--right'}`}
              initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 + i * 0.15, duration: 0.6 }}
            >
              <div className="experience__dot" />
              <div className="experience__card glass-card">
                <div className="experience__card-header">
                  <h3 className="experience__company">{intern.company}</h3>
                  <div className="experience__meta">
                    <span className="experience__role">
                      <FaBriefcase size={14} />
                      {intern.role}
                    </span>
                    <span className="experience__period">
                      <FaCalendarAlt size={14} />
                      {intern.period}
                    </span>
                    <span className="experience__location">
                      <FaMapMarkerAlt size={14} />
                      {intern.location}
                    </span>
                  </div>
                </div>
                <ul className="experience__highlights">
                  {intern.highlights.map((h, j) => (
                    <li key={j} className="experience__highlight">{h}</li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
