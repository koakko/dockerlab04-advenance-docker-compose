import React, { useEffect, useRef } from 'react';
import CyberpunkLeft from '../LeftSection/CyberpunkLeft';
import RegistrationForm from '../Form/RegistrationForm';
import './RegistrationLayout.css';

const RegistrationLayout = () => {
  const layoutRef = useRef(null); // ဒီ layout div ကို reference လုပ်မယ်

  useEffect(() => {
    if (!layoutRef.current) return; // သေချာရှိမှ ဆက်လုပ်

    const container = layoutRef.current;

    // particles container ရှိမရှိ စစ်ပါ (ရှိရင် မထပ်ဖန်တီးတော့ဘူး)
    let particlesContainer = container.querySelector('.particles');
    if (!particlesContainer) {
      particlesContainer = document.createElement('div');
      particlesContainer.className = 'particles';
      container.appendChild(particlesContainer);
    }

    // particles 50 ခု ဖန်တီးပါ
    for (let i = 0; i < 50; i++) {
      const p = document.createElement('div');
      p.className = 'particle';
      p.style.width = `${Math.random() * 6 + 2}px`;
      p.style.height = p.style.width;
      p.style.left = `${Math.random() * 100}vw`;
      p.style.top = `${Math.random() * 100}vh`; // အပေါ်ကနေ စဖြစ်အောင်
      p.style.animationDelay = `${Math.random() * 15}s`;
      p.style.animationDuration = `${Math.random() * 20 + 15}s`;
      particlesContainer.appendChild(p);
    }
  }, []); // တစ်ခါတည်း လုပ်မယ်

  return (
    <div className="layout" ref={layoutRef}>
      <div className="left-panel">
        <CyberpunkLeft />
      </div>
      <div className="right-panel">
        <RegistrationForm />
      </div>
    </div>
  );
};

export default RegistrationLayout;