import AriaAssistant from './assistant/AriaAssistant'
import { useState, useEffect } from 'react'
import { getPolicies } from './api'
import './index.css'

function App() {
  const [showSupport, setShowSupport] = useState(false)
  useEffect(() => {
  getPolicies()
    .then(data => {
      console.log('Backend connected! Policies:', data)
    })
    .catch(error => {
      console.error('Backend connection failed:', error)
    })
}, [])

  return (
    <div className="website">

      {/* Announcement Bar */}
      <div className="announcement">
        A LITTLE LUXURY, A LOT OF LOVE FOR YOUR SKIN
      </div>

      {/* Navigation */}
      <nav className="navbar">
        <div className="nav-links">
          <a href="#home">HOME</a>
          <a href="#collections">COLLECTIONS</a>
          <a href="#bestsellers">BESTSELLERS</a>
          <a href="#story">OUR STORY</a>
        </div>

        <div className="brand-logo">
          AURA
          <span>SKINCARE</span>
        </div>

        <div className="nav-actions">
          <a href="#search">SEARCH</a>
          <a href="#account">ACCOUNT</a>
          <a href="#bag">BAG (0)</a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero" id="home">
        <div className="hero-image"></div>

        <div className="hero-content">
          <p className="eyebrow">THE BEAUTY OF NATURE</p>

          <h1>
            Nature's touch.
            <br />
            Timeless beauty.
          </h1>

          <p className="hero-description">
            Discover thoughtfully crafted skincare rituals
            inspired by the beauty and wisdom of nature.
          </p>

          <a href="#collections" className="shop-button">
            EXPLORE COLLECTION
          </a>
        </div>
      </section>

      {/* Introduction */}
      <section className="intro" id="story">
        <p className="eyebrow">A RITUAL OF SELF LOVE</p>
        <h2>Beauty that begins with nature.</h2>
        <p>
          Celebrate your skin with carefully selected ingredients
          and simple rituals designed for everyday beauty.
        </p>
      </section>

      {/* Bestsellers */}
      <section className="bestsellers" id="bestsellers">
        <div className="section-heading">
          <div>
            <p className="eyebrow">OUR FAVOURITES</p>
            <h2>Discover our bestsellers</h2>
          </div>
          <a href="#collections">VIEW ALL PRODUCTS →</a>
        </div>

        <div className="product-grid">
          <div className="product-card">
            <img
              src="https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=700"
              alt="Skincare serum"
            />
            <h3>Vitamin C Serum</h3>
            <p>Brightening · 30ml</p>
            <strong>₹699</strong>
          </div>

          <div className="product-card">
            <img
              src="https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?w=700"
              alt="Luxury skincare product"
            />
            <h3>Hydrating Sunscreen</h3>
            <p>Protection · SPF 50</p>
            <strong>₹499</strong>
          </div>

          <div className="product-card">
            <img
              src="https://images.unsplash.com/photo-1600612253971-422e7f7faeb6?w=700"
              alt="Skincare cream"
            />
            <h3>Night Repair Cream</h3>
            <p>Nourishing · 50ml</p>
            <strong>₹1,250</strong>
          </div>
        </div>
      </section>

      {/* Brand Banner */}
      <section className="brand-banner" id="collections">
        <p className="eyebrow">YOUR SKIN DESERVES THE BEST</p>
        <h2>Make every day a skincare ritual.</h2>
        <a href="#bestsellers" className="light-button">
          SHOP OUR COLLECTION
        </a>
      </section>

      {/* Footer */}
      <footer>
        <h2>AURA SKINCARE</h2>
        <p>Inspired by nature. Created with care.</p>
        <p>© 2026 Aura Skincare. All rights reserved.</p>
      </footer>

      {/* Aria Support Button */}
      
      {/* Aria Support Button */}
      <button
        className="aria-button"
        onClick={() => setShowSupport(!showSupport)}
      >
        <span>✧</span> TALK TO ARIA
      </button>

      {/* Aria Assistant */}
      {showSupport && (
        <AriaAssistant
          onClose={() => setShowSupport(false)}
        />
      )}

    </div>
  )
}

export default App
