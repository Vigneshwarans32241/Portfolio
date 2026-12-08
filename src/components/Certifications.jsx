import { motion } from 'framer-motion';
import { FaExternalLinkAlt } from 'react-icons/fa';
import { certifications } from '../data/resumeData';
import './Certifications.css';

const badgeMeta = {
  Silver: { color: 'var(--color-primary)', glow: 'var(--glow-primary)' },
  Elite: { color: 'var(--color-primary)', glow: 'var(--glow-primary)' },
  Certified: { color: 'var(--color-text-secondary)', glow: 'var(--glow-primary)' },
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
            return (
              <motion.a
                key={i}
                href={cert.url}
                target="_blank"
                rel="noopener noreferrer"
                className="certifications__card glass-card"
                style={{ '--cert-color': meta.color, '--cert-glow': meta.glow }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 + i * 0.08 }}
              >
                <div className="certifications__accent" />
                <div className="certifications__content">
                  <div className="certifications__logo-box">
                    <img src={cert.image} alt={cert.name} className="certifications__logo" loading="lazy" />
                  </div>
                  <div className="certifications__info">
                    <h4 className="certifications__name">{cert.name}</h4>
                    <span className="certifications__badge" style={{ color: meta.color }}>{cert.badge}</span>
                  </div>
                  <FaExternalLinkAlt size={12} className="certifications__link-icon" aria-hidden="true" />
                </div>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
