import { motion } from 'framer-motion';
import { FaMedal, FaStar, FaCheckCircle } from 'react-icons/fa';
import { certifications } from '../data/resumeData';
import './Certifications.css';

const badgeMeta = {
  Silver: { icon: FaMedal, color: 'var(--color-primary)', glow: 'var(--glow-primary)' },
  Elite: { icon: FaStar, color: 'var(--color-primary)', glow: 'var(--glow-primary)' },
  Certified: { icon: FaCheckCircle, color: 'var(--color-text-secondary)', glow: 'var(--glow-primary)' },
};

const Certifications = () => {
  return (
    <section className="certifications section" id="certifications">
      <div className="container">
        <div className="section-header">
          <motion.span
            className="section-label"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            // Credentials
          </motion.span>
          <motion.h2
            className="section-title"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            certifications.verify()
          </motion.h2>
        </div>

        <div className="certifications__grid">
          {certifications.map((cert, i) => {
            const meta = badgeMeta[cert.badge] || badgeMeta.Certified;
            const Icon = meta.icon;
            return (
              <motion.div
                key={i}
                className="certifications__card glass-card"
                style={{ '--cert-color': meta.color, '--cert-glow': meta.glow }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 + i * 0.08 }}
              >
                <div className="certifications__accent" />
                <div className="certifications__content">
                  <Icon size={22} style={{ color: meta.color, flexShrink: 0 }} />
                  <div>
                    <h4 className="certifications__name">{cert.name}</h4>
                    <span className="certifications__badge" style={{ color: meta.color }}>{cert.badge}</span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
