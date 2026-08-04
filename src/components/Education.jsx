import { motion } from 'framer-motion';
import { FaUniversity, FaGraduationCap, FaCalendarAlt, FaShieldAlt, FaBookOpen, FaCheckCircle, FaMapMarkerAlt } from 'react-icons/fa';
import { education } from '../data/resumeData';
import './Education.css';

const coursework = [
  'Network & Wireless Security',
  'Ethical Hacking & Reconnaissance',
  'Web Application Security',
  'Malware Analysis & Forensics',
  'Operating Systems & Linux Security',
  'Information Security & Auditing',
];

const Education = () => {
  return (
    <section className="education section" id="education">
      <div className="container">
        <div className="section-header">
          <motion.span
            className="section-label"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            // Academic Background
          </motion.span>
          <motion.h2
            className="section-title"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            education.getQualification()
          </motion.h2>
          <motion.p
            className="section-subtitle"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            Specialized engineering degree in Cybersecurity & Computer Science
          </motion.p>
        </div>

        <motion.div
          className="education__container glass-card"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          {/* Top Status Header */}
          <div className="education__top-bar">
            <div className="education__status-indicator">
              <span className="education__status-pulse" />
              <span className="education__status-text">DEGREE IN PROGRESS (CURRENT)</span>
            </div>
            <div className="education__duration-badge">
              <FaCalendarAlt size={12} />
              <span>{education.duration}</span>
            </div>
          </div>

          <div className="education__grid">
            {/* Main Degree Info */}
            <div className="education__main-info">
              <div className="education__institution-header">
                <div className="education__icon-box">
                  <FaUniversity size={28} />
                </div>
                <div>
                  <h3 className="education__institution-name">{education.institution}</h3>
                  <span className="education__location">
                    <FaMapMarkerAlt size={12} /> {education.location}
                  </span>
                </div>
              </div>

              <div className="education__degree-box">
                <div className="education__degree-title">
                  <FaGraduationCap size={20} className="education__degree-icon" />
                  <h4>{education.degree}</h4>
                </div>
                <div className="education__spec-tag">
                  <FaShieldAlt size={13} />
                  <span>{education.specialization}</span>
                </div>
              </div>

              <div className="education__metrics">
                <div className="education__metric-card">
                  <span className="education__metric-label">CURRENT CGPA</span>
                  <div className="education__metric-val-group">
                    <span className="education__metric-value">{education.cgpa}</span>
                    <span className="education__metric-max">/ 10.0</span>
                  </div>
                </div>

                <div className="education__metric-card">
                  <span className="education__metric-label">ACADEMIC STATUS</span>
                  <span className="education__metric-status">Active Student</span>
                </div>
              </div>
            </div>

            {/* Coursework & Focus Areas */}
            <div className="education__coursework-side">
              <div className="education__coursework-header">
                <FaBookOpen size={16} className="education__course-icon" />
                <h4>Core Specialization Modules</h4>
              </div>
              <ul className="education__coursework-list">
                {coursework.map((course, idx) => (
                  <li key={idx} className="education__coursework-item">
                    <FaCheckCircle size={12} className="education__check-icon" />
                    <span>{course}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Education;
