import React from 'react'
import './landing.css'

export default function Landing(){
  return (
    <div className="landing-root">
      <header className="hero">
        <div className="hero-content">
          <h1 className="title">MoodTracker</h1>
          <p className="subtitle">Quickly log your mood, spot patterns, and build healthier habits.</p>
          <div className="cta-row">
            <a className="btn primary" href="#open-app">Open the app</a>
            <a className="btn ghost" href="#learn-more">Learn more</a>
          </div>
        </div>
        <aside className="hero-art" aria-hidden>
          <div className="mood-card happy">😊</div>
          <div className="mood-card neutral">😐</div>
          <div className="mood-card sad">😔</div>
        </aside>
      </header>

      <section className="features">
        <h2>Features</h2>
        <ul>
          <li>One-tap mood logging</li>
          <li>Daily notes and tags</li>
          <li>Visual mood timeline</li>
          <li>Anonymous and local-first</li>
        </ul>
      </section>

      <footer className="footer">Built with ❤️ — Keep tracking your mood</footer>
    </div>
  )
}
