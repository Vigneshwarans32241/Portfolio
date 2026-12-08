import { motion } from 'framer-motion';
import { FaBriefcase, FaTrophy, FaShieldAlt, FaCertificate, FaGithub } from 'react-icons/fa';
import { GithubCalendar } from './ui/github-calendar';
import { Surface } from './ui/surface';
import './About.css';

const stats = [
  { icon: FaBriefcase, value: '3', label: 'Internships', color: 'var(--color-primary)' },
  { icon: FaTrophy, value: '7+', label: 'CTF Podiums', color: 'var(--color-gold, #fbbf24)' },
  { icon: FaShieldAlt, value: 'Petpooja', label: 'Hall of Fame', color: 'var(--color-accent)' },
  { icon: FaCertificate, value: '5', label: 'Certifications', color: 'var(--color-secondary)' },
];

const terminalLines = [
  { prompt: true, text: 'whoami' },
  { prompt: false, text: 'Vigneshwaran S — Cybersecurity Enthusiast, Developer & CTF Player' },
  { prompt: true, text: 'cat about.txt' },
  { prompt: false, text: 'Cybersecurity undergraduate at St. Joseph\'s College of Engineering with' },
  { prompt: false, text: 'internship experience in secure app development & network security, and' },
  { prompt: false, text: '7+ CTF podium finishes (incl. 1st at OWASP National CTF). Petpooja Hall' },
  { prompt: false, text: 'of Fame recipient for a valid production security disclosure. Building' },
  { prompt: false, text: 'applied security tools spanning network analysis & quantum threat detection.' },
  { prompt: true, text: 'ls skills/' },
  { prompt: false, text: 'web-security  pentesting  vuln-assessment  python  java  fastapi  qiskit' },
];

const About = () => {
  return (
    <section className="about section" id="about">
      <div className="container">
        <div className="section-header">
          <motion.span
            className="section-label"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            // About Me
          </motion.span>
          <motion.h2
            className="section-title"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            who_am_i()
          </motion.h2>
        </div>

        <motion.div
          className="about__terminal"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          <div className="about__terminal-header">
            <div className="about__terminal-dots">
              <span className="about__dot about__dot--red" />
              <span className="about__dot about__dot--yellow" />
              <span className="about__dot about__dot--green" />
            </div>
            <span className="about__terminal-title">visitor@vignesh:~</span>
          </div>
          <div className="about__terminal-body">
            {terminalLines.map((line, i) => (
              <motion.div
                key={i}
                className="about__terminal-line"
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + i * 0.08 }}
              >
                {line.prompt ? (
                  <>
                    <span className="about__prompt">visitor@vignesh:~$</span>
                    <span className="about__command">{line.text}</span>
                  </>
                ) : (
                  <span className="about__output">{line.text}</span>
                )}
              </motion.div>
            ))}
            <div className="about__terminal-line">
              <span className="about__prompt">visitor@vignesh:~$</span>
              <span className="about__cursor">█</span>
            </div>
          </div>
        </motion.div>

        <div className="about__stats">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              className="about__stat glass-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 + i * 0.08 }}
            >
              <stat.icon size={22} className="about__stat-icon" />
              <span className="about__stat-value">{stat.value}</span>
              <span className="about__stat-label">{stat.label}</span>
            </motion.div>
          ))}
        </div>

        {/* GitHub Contribution Calendar */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
        >
          <Surface variant="transparent" className="github-calendar-wrapper">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
              <FaGithub size={20} style={{ color: 'var(--color-primary)' }} />
              <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--color-text-primary)', fontSize: '1rem', fontWeight: 600 }}>
                GitHub Activity
              </span>
            </div>
            <GithubCalendar
              username="Vigneshwarans32241"
              colorSchema="cyber"
              variant="default"
              shape="rounded"
              showTotal={true}
            />
          </Surface>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
