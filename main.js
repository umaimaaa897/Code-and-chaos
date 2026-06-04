/* CSS Reset & Variables */
:root {
  --bg-primary: #070709;
  --bg-secondary: #111115;
  --accent-cyan: #00f0ff;
  --accent-purple: #9d00ff;
  --text-primary: #f5f5f7;
  --text-secondary: #8e8e93;
  --text-tertiary: #48484a;
  --glass-bg: rgba(18, 18, 24, 0.7);
  --glass-border: rgba(255, 255, 255, 0.06);
  --glass-glow: rgba(0, 240, 255, 0.15);
  
  --font-display: 'Syne', sans-serif;
  --font-body: 'Outfit', sans-serif;
  --font-mono: 'Space Grotesk', sans-serif;
  
  --cursor-size: 20px;
}
* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}
html {
  scroll-behavior: smooth;
  background-color: var(--bg-primary);
  color: var(--text-primary);
  font-family: var(--font-body);
  overflow-x: hidden;
}
/* Custom Scrollbar */
::-webkit-scrollbar {
  width: 8px;
}
::-webkit-scrollbar-track {
  background: var(--bg-primary);
}
::-webkit-scrollbar-thumb {
  background: #2c2c35;
  border-radius: 4px;
}
::-webkit-scrollbar-thumb:hover {
  background: #3e3e4a;
}
body {
  min-height: 100vh;
  position: relative;
  overflow-x: hidden;
}
/* Custom Cursor */
.custom-cursor {
  width: var(--cursor-size);
  height: var(--cursor-size);
  border: 1px solid rgba(255, 255, 255, 0.4);
  border-radius: 50%;
  position: fixed;
  transform: translate(-50%, -50%);
  pointer-events: none;
  z-index: 9999;
  transition: width 0.3s, height 0.3s, background-color 0.3s, border-color 0.3s;
}
.custom-cursor-dot {
  width: 4px;
  height: 4px;
  background-color: var(--accent-cyan);
  border-radius: 50%;
  position: fixed;
  transform: translate(-50%, -50%);
  pointer-events: none;
  z-index: 10000;
  box-shadow: 0 0 8px var(--accent-cyan);
}
.custom-cursor.hovered {
  width: 50px;
  height: 50px;
  background-color: rgba(255, 255, 255, 0.05);
  border-color: var(--accent-cyan);
  box-shadow: 0 0 15px rgba(0, 240, 255, 0.3);
}
/* Background Ambient Glows */
.bg-glow {
  position: fixed;
  border-radius: 50%;
  filter: blur(150px);
  pointer-events: none;
  opacity: 0.15;
  z-index: -1;
}
.bg-glow-1 {
  width: 50vw;
  height: 50vw;
  background: radial-gradient(circle, var(--accent-purple) 0%, transparent 70%);
  top: -10vw;
  right: -10vw;
}
.bg-glow-2 {
  width: 60vw;
  height: 60vw;
  background: radial-gradient(circle, var(--accent-cyan) 0%, transparent 70%);
  bottom: -10vw;
  left: -20vw;
}
/* Navigation Header */
header {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  z-index: 100;
  padding: 1.5rem 2rem;
  backdrop-filter: blur(15px);
  -webkit-backdrop-filter: blur(15px);
  border-bottom: 1px solid var(--glass-border);
  background: rgba(7, 7, 9, 0.6);
}
.nav-container {
  max-width: 1400px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.logo {
  font-family: var(--font-display);
  font-weight: 800;
  font-size: 1.5rem;
  letter-spacing: 0.1em;
  color: var(--text-primary);
  position: relative;
}
nav {
  display: flex;
  gap: 2.5rem;
}
.nav-link {
  text-decoration: none;
  color: var(--text-secondary);
  font-size: 0.95rem;
  font-weight: 400;
  letter-spacing: 0.05em;
  transition: color 0.3s;
}
.nav-link:hover {
  color: var(--accent-cyan);
}
.status-badge {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  background: rgba(255, 255, 255, 0.04);
  padding: 0.5rem 1rem;
  border-radius: 20px;
  border: 1px solid var(--glass-border);
  font-size: 0.85rem;
  font-family: var(--font-mono);
  text-transform: uppercase;
}
.pulse-dot {
  width: 6px;
  height: 6px;
  background: var(--accent-cyan);
  border-radius: 50%;
  box-shadow: 0 0 8px var(--accent-cyan);
  animation: pulse 1.8s infinite;
}
@keyframes pulse {
  0% { transform: scale(1); opacity: 1; }
  50% { transform: scale(1.6); opacity: 0.4; }
  100% { transform: scale(1); opacity: 1; }
}
/* Glassmorphism utility */
.glass {
  background: var(--glass-bg);
  border: 1px solid var(--glass-border);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
}
/* Hero Section */
.hero {
  min-height: 90vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 8rem 2rem 4rem 2rem;
  position: relative;
  text-align: center;
}
.hero-content {
  max-width: 800px;
}
.tagline {
  font-family: var(--font-mono);
  font-size: 0.9rem;
  color: var(--accent-cyan);
  text-transform: uppercase;
  letter-spacing: 0.25em;
  margin-bottom: 1.5rem;
}
.hero h1 {
  font-family: var(--font-display);
  font-size: 5rem;
  font-weight: 800;
  line-height: 0.95;
  letter-spacing: -0.02em;
  margin-bottom: 2rem;
}
.gradient-text {
  background: linear-gradient(135deg, var(--text-primary) 30%, var(--accent-cyan) 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}
.hero-desc {
  font-size: 1.2rem;
  color: var(--text-secondary);
  line-height: 1.6;
  margin-bottom: 3.5rem;
  font-weight: 300;
}
.scroll-prompt {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.75rem;
  color: var(--text-secondary);
  font-family: var(--font-mono);
  font-size: 0.8rem;
  text-transform: uppercase;
  letter-spacing: 0.15em;
}
.scroll-arrow {
  animation: bounce 2s infinite;
}
@keyframes bounce {
  0%, 20%, 50%, 80%, 100% { transform: translateY(0); }
  40% { transform: translateY(-10px); }
  60% { transform: translateY(-5px); }
}
/* Controls / Settings Section */
.controls-section {
  display: flex;
  justify-content: center;
  padding: 2rem;
  margin-bottom: 4rem;
}
.control-panel {
  width: 100%;
  max-width: 900px;
  border-radius: 16px;
  padding: 2rem;
  box-shadow: 0 20px 40px rgba(0,0,0,0.3);
}
.panel-header {
  border-bottom: 1px solid rgba(255,255,255,0.06);
  padding-bottom: 1.2rem;
  margin-bottom: 2rem;
}
.panel-header h3 {
  font-family: var(--font-display);
  font-size: 1.2rem;
  letter-spacing: 0.1em;
  color: var(--text-primary);
}
.panel-subtitle {
  font-family: var(--font-mono);
  font-size: 0.8rem;
  color: var(--accent-cyan);
  text-transform: uppercase;
}
.panel-body {
  display: grid;
  grid-template-columns: 1.2fr 1fr;
  gap: 3rem;
}
@media (max-width: 768px) {
  .panel-body {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
}
.control-group {
  display: flex;
  flex-direction: column;
  gap: 1.2rem;
}
.control-group label {
  font-family: var(--font-display);
  font-size: 0.95rem;
  letter-spacing: 0.05em;
  color: var(--text-primary);
  text-transform: uppercase;
}
.sliders {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}
.slider-item {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}
.slider-item.flex-row {
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
}
.slider-label {
  font-size: 0.85rem;
  color: var(--text-secondary);
}
.value-display {
  font-family: var(--font-mono);
  font-size: 0.85rem;
  color: var(--accent-cyan);
  align-self: flex-end;
}
/* Custom Range Input */
input[type="range"] {
  -webkit-appearance: none;
  width: 100%;
  height: 4px;
  background: #22222a;
  border-radius: 2px;
  outline: none;
  margin: 8px 0;
}
input[type="range"]::-webkit-slider-thumb {
  -webkit-appearance: none;
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background: var(--text-primary);
  cursor: pointer;
  transition: transform 0.2s, background-color 0.2s;
  box-shadow: 0 0 10px rgba(255,255,255,0.4);
}
input[type="range"]::-webkit-slider-thumb:hover {
  background: var(--accent-cyan);
  transform: scale(1.2);
  box-shadow: 0 0 12px var(--accent-cyan);
}
/* Custom Toggle Switch */
.toggle-switch {
  position: relative;
  display: inline-block;
  width: 44px;
  height: 22px;
}
.toggle-switch input {
  opacity: 0;
  width: 0;
  height: 0;
}
.slider-round {
  position: absolute;
  cursor: pointer;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: #22222a;
  transition: .3s;
  border-radius: 22px;
  border: 1px solid var(--glass-border);
}
.slider-round:before {
  position: absolute;
  content: "";
  height: 14px;
  width: 14px;
  left: 3px;
  bottom: 3px;
  background-color: var(--text-primary);
  transition: .3s;
  border-radius: 50%;
}
.toggle-switch input:checked + .slider-round {
  background-color: rgba(0, 240, 255, 0.15);
  border-color: var(--accent-cyan);
}
.toggle-switch input:checked + .slider-round:before {
  transform: translateX(22px);
  background-color: var(--accent-cyan);
  box-shadow: 0 0 8px var(--accent-cyan);
}
/* Grid Section (Main Attraction) */
.grid-section {
  position: relative;
  width: 100%;
  padding: 6rem 2rem 12rem 2rem;
  overflow: visible; /* Required so offset columns don't clip unless desired, but we want overlap */
}
.grid-container {
  max-width: 1300px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 3.5rem;
  perspective: 1200px; /* Crucial for 3D tilts */
  transform-style: preserve-3d;
}
@media (max-width: 992px) {
  .grid-container {
    grid-template-columns: 1fr;
    gap: 3rem;
  }
  .grid-col {
    transform: none !important; /* Disable asymmetric scrolling on mobile */
  }
}
.grid-col {
  display: flex;
  flex-direction: column;
  gap: 3.5rem;
  transform-style: preserve-3d;
  will-change: transform;
}
/* Column vertical offsets to avoid static baseline alignment */
.col-left {
  padding-top: 100px;
}
.col-center {
  padding-top: 0px;
}
.col-right {
  padding-top: 200px;
}
@media (max-width: 992px) {
  .col-left, .col-center, .col-right {
    padding-top: 0;
  }
}
/* Grid Item Styles */
.grid-item {
  width: 100%;
  position: relative;
  transform-style: preserve-3d;
  perspective: 1000px;
}
.card-wrapper {
  width: 100%;
  transform-style: preserve-3d;
  will-change: transform;
}
.card-inner {
  position: relative;
  width: 100%;
  aspect-ratio: 4/5;
  border-radius: 16px;
  overflow: hidden;
  background-color: var(--bg-secondary);
  border: 1px solid var(--glass-border);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.4);
  transform-style: preserve-3d;
  cursor: pointer;
}
.card-inner img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transform: scale(1.02); /* Slight scale to hide image boundary */
  transition: transform 0.6s cubic-bezier(0.2, 0.8, 0.2, 1);
  will-change: transform;
}
.grid-item:hover .card-inner img {
  transform: scale(1.08);
}
.card-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(
    to top,
    rgba(7, 7, 9, 0.95) 0%,
    rgba(7, 7, 9, 0.4) 45%,
    rgba(0, 0, 0, 0) 100%
  );
  opacity: 0.85;
  transition: opacity 0.4s;
  z-index: 1;
}
.grid-item:hover .card-overlay {
  opacity: 0.95;
}
.card-content {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  padding: 2rem;
  z-index: 2;
  transform: translateZ(40px); /* Pushes text forward in 3D space */
  transition: transform 0.5s cubic-bezier(0.2, 0.8, 0.2, 1);
}
.card-number {
  font-family: var(--font-mono);
  font-size: 0.75rem;
  color: var(--accent-cyan);
  letter-spacing: 0.15em;
  display: block;
  margin-bottom: 0.5rem;
}
.card-content h3 {
  font-family: var(--font-display);
  font-size: 1.4rem;
  font-weight: 700;
  line-height: 1.2;
  margin-bottom: 0.6rem;
  letter-spacing: 0.02em;
}
.card-content p {
  font-size: 0.9rem;
  color: var(--text-secondary);
  line-height: 1.4;
  font-weight: 300;
  opacity: 0;
  transform: translateY(10px);
  transition: opacity 0.4s, transform 0.4s;
}
.grid-item:hover .card-content p {
  opacity: 1;
  transform: translateY(0);
}
.grid-item:hover .card-content {
  transform: translateZ(60px);
}
/* Explanation / Math Section */
.math-section {
  padding: 8rem 2rem;
  background-color: var(--bg-secondary);
  position: relative;
  border-top: 1px solid var(--glass-border);
  z-index: 5;
}
.section-container {
  max-width: 1200px;
  margin: 0 auto;
}
.math-section h2 {
  font-family: var(--font-display);
  font-size: 2.5rem;
  font-weight: 800;
  text-align: center;
  margin-bottom: 4rem;
  letter-spacing: 0.05em;
}
.cards-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: 2rem;
}
.math-card {
  padding: 2.5rem;
  border-radius: 16px;
  display: flex;
  flex-direction: column;
  gap: 1.2rem;
  box-shadow: 0 15px 35px rgba(0, 0, 0, 0.2);
}
.card-icon {
  font-size: 2rem;
  color: var(--accent-cyan);
}
.math-card h3 {
  font-family: var(--font-display);
  font-size: 1.3rem;
  letter-spacing: 0.02em;
}
.math-card p {
  color: var(--text-secondary);
  font-size: 0.95rem;
  line-height: 1.6;
  font-weight: 300;
}
.math-formula {
  background: rgba(0, 0, 0, 0.3);
  border: 1px solid rgba(255, 255, 255, 0.04);
  padding: 1rem;
  border-radius: 8px;
  font-family: var(--font-mono);
  font-size: 0.9rem;
  color: var(--accent-cyan);
  text-align: center;
  margin: 0.5rem 0;
  box-shadow: inset 0 2px 8px rgba(0,0,0,0.5);
}
.math-explanation {
  font-size: 0.85rem !important;
  color: #72727a !important;
  border-left: 2px solid var(--accent-purple);
  padding-left: 0.75rem;
}
/* Footer Section */
footer {
  padding: 4rem 2rem;
  background: var(--bg-primary);
  border-top: 1px solid var(--glass-border);
  z-index: 5;
  position: relative;
}
.footer-container {
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 2rem;
  color: var(--text-secondary);
  font-size: 0.9rem;
}
.tech-stack {
  display: flex;
  gap: 1.5rem;
  font-family: var(--font-mono);
  font-size: 0.8rem;
  text-transform: uppercase;
}
.tech-stack span {
  padding: 0.3rem 0.8rem;
  background: rgba(255,255,255,0.03);
  border-radius: 4px;
  border: 1px solid var(--glass-border);
}
@media (max-width: 768px) {
  .footer-container {
    flex-direction: column;
    text-align: center;
  }
}
