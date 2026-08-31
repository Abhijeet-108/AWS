import React, { useEffect, useState } from 'react';
import './ThemeToggle.css';

const ThemeToggle = () => {
  const [dark, setDark] = useState(() => {
    const saved = localStorage.getItem('theme');
    return saved ? saved === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  useEffect(() => {
    const className = dark ? 'dark' : 'light';
    document.documentElement.className = className;
    localStorage.setItem('theme', dark ? 'dark' : 'light');
  }, [dark]);

  const toggle = () => setDark(!dark);

  return (
    <button className="theme-toggle" onClick={toggle} title="Toggle light/dark mode">
      {dark ? '☀️' : '🌙'}
    </button>
  );
};

export default ThemeToggle;
