import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaEnvelope, FaPhone, FaChevronDown } from 'react-icons/fa';
import { SplitFlapDisplay } from './ui/split-flap-display';
import { personalInfo } from '../data/resumeData';
import './Hero.css';

const Hero = () => {
  const [displayText, setDisplayText] = useState('');
  const fullText = personalInfo.tagline;

  useEffect(() => {
    let i = 0;
    const timer = setInterval(() => {
      if (i <= fullText.length) {
        setDisplayText(fullText.slice(0, i));
        i++;
      } else {
        clearInterval(timer);
      }
    }, 50);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="hero" id="hero">
      <div className="hero__bg" />
      <div className="hero__particles">
        {[...Array(20)].map((_, i) => (
          <div key={i} className="hero__particle" style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 5}s`,
            animationDuration: `${3 + Math.random() * 4}s`,
          }} />
        ))}
      </div>
      <div className="hero__content container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="hero__text"
        >
          <span className="hero__greeting">Hello, I'm</span>
          <h1 className="hero__name">{personalInfo.name}</h1>

          {/* Split Flap Display for tagline */}
          <div className="split-flap-wrapper">
            <SplitFlapDisplay
              text={personalInfo.tagline}
              columns={personalInfo.tagline.length}
              size="sm"
              accentColor="#00ff88"
              showIndicators={true}
              staggerDelay={40}
              flipSpeed={30}
            />
          </div>

          <div className="hero__tagline">
            <span className="hero__tagline-prefix">$ </span>
            <span className="hero__tagline-text">{displayText}</span>
            <span className="hero__cursor">|</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="hero__cta"
        >
          <a href="#projects" className="hero__btn hero__btn--primary">View Projects</a>
          <a href="#contact" className="hero__btn hero__btn--secondary">Contact Me</a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="hero__socials"
        >
          <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="hero__social" aria-label="GitHub">
            <FaGithub size={20} />
          </a>
          <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="hero__social" aria-label="LinkedIn">
            <FaLinkedin size={20} />
          </a>
          <a href={`mailto:${personalInfo.email}`} className="hero__social" aria-label="Email">
            <FaEnvelope size={20} />
          </a>
          <a href={`tel:${personalInfo.phone}`} className="hero__social" aria-label="Phone">
            <FaPhone size={20} />
          </a>
        </motion.div>
      </div>

      <a href="#about" className="hero__scroll">
        <FaChevronDown size={20} />
      </a>
    </section>
  );
};

export default Hero;
