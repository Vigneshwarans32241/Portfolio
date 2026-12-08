import { motion } from 'framer-motion';
import { FaShieldAlt, FaRobot, FaNetworkWired } from 'react-icons/fa';
import PixelCard from './ui/PixelCard';
import { projects } from '../data/resumeData';
import './Projects.css';

const iconMap = {
  shield: FaShieldAlt,
  robot: FaRobot,
  network: FaNetworkWired,
};

const Projects = () => {
  return (
    <section className="projects section" id="projects">
      <div className="container">
        <div className="section-header">
          <motion.span
            className="section-label"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            // Featured Work
          </motion.span>
          <motion.h2
            className="section-title"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            projects.showcase()
          </motion.h2>
          <motion.p
            className="section-subtitle"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            Security tools, AI platforms, and quantum-inspired threat detection
          </motion.p>
        </div>

        <div className="projects__grid">
          {projects.map((project, i) => {
            const Icon = iconMap[project.icon];
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 + i * 0.12, duration: 0.5 }}
              >
                <PixelCard variant="cyber" className="projects__card">
                  <div className="projects__card-inner">
                    <div className="projects__icon-wrapper">
                      <Icon size={26} />
                    </div>
                    <h3 className="projects__title">{project.title}</h3>
                    <ul className="projects__desc">
                      {project.description.map((d, j) => (
                        <li key={j}>{d}</li>
                      ))}
                    </ul>
                    <div className="projects__tech">
                      {project.tech.map((t) => (
                        <span key={t} className="projects__tech-tag">{t}</span>
                      ))}
                    </div>
                  </div>
                </PixelCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Projects;
