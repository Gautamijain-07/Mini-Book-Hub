import React from 'react'

const Home = () => {
  return (
    <div className="home-info">
      <h1 className="hero-title">Welcome to <span className="highlight">MiniBookHub</span></h1>
      <p className="tagline">Your digital bookshelf with serious vibes. 📚✨</p>
      <p>Explore curated collections across genres like:</p>
      <ul className="category-list">
        <li>🔥 Thrillers</li>
        <li>💡 Self-help</li>
        <li>🎭 Fiction</li>
        <li>🤣 Comics & Manga</li>
        <li>🌈 Feel-good reads</li>
      </ul>
      <p className="cta">Start your book journey now—your next fave is waiting. 📘🚀</p>
    </div>
  );
}

export default Home
