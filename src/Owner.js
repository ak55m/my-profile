import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa';
import Akeem from './img/akeem.jpeg';
import ResumePdf from './pdf/Akeem_Resume_Grad.docx-2.pdf';

const Owner = () => (
  <motion.main className="hero" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }}>
    <section className="hero-copy">
      <p className="eyebrow"><span /> PhD researcher · autonomous aerial systems</p>
      <h1>Aerial manipulation</h1>
      <p className="hero-subtitle">Learning how bimanual arms can facilitate aerial manipulation on standard UAV systems.</p>
      <div className="hero-actions">
        <a className="button button-primary" href={ResumePdf} target="_blank" rel="noopener noreferrer">View résumé</a>
        <a className="button button-secondary" href="https://www.linkedin.com/in/akeemmohammedutdedu/" target="_blank" rel="noopener noreferrer"><FaLinkedinIn /> Connect</a>
      </div>
      <div className="social-row">
        <a href="https://github.com/ak55m" target="_blank" rel="noopener noreferrer"><FaGithub /> GitHub</a>
        <span>Aerial manipulation</span>
        <span>UT Dallas · Computer Science</span>
      </div>
    </section>
    <aside className="hero-visual scientist-visual">
      <div className="photo-frame"><img src={Akeem} alt="Akeem Mohammed" /></div>
    </aside>
    <section className="about-panel">
      <p className="section-kicker">A little about me</p>
      <p>First-year PhD student researching drones as a service through aerial manipulation, advised by <a href="https://profiles.utdallas.edu/i-ling.yen" target="_blank" rel="noopener noreferrer">Professor I-Ling Yen</a>.</p>
      <div className="research-path" aria-label="Research path: autonomous UAVs, embodied robotics, and drones as a service">
        <div className="path-step"><span className="path-number">01</span><strong>Research</strong><small>Autonomous UAVs</small></div>
        <div className="path-connector" aria-hidden="true"><span /></div>
        <div className="path-step"><span className="path-number">02</span><strong>Systems</strong><small>Embodied robotics</small></div>
        <div className="path-connector" aria-hidden="true"><span /></div>
        <div className="path-step"><span className="path-number">03</span><strong>Direction</strong><small>Drones as a Service</small></div>
      </div>
    </section>
  </motion.main>
);

export default Owner;
