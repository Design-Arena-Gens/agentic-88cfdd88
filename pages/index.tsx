import { useState, useEffect } from 'react'
import Head from 'next/head'
import { motion } from 'framer-motion'

interface Cookie {
  id: number
  name: string
  description: string
  price: string
  image: string
  ingredients: string[]
}

const cookies: Cookie[] = [
  {
    id: 1,
    name: "Chocolate Chip Delight",
    description: "Classic chocolate chip cookies with premium Belgian chocolate chunks and a hint of vanilla.",
    price: "$12.99",
    image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=400&h=300&fit=crop",
    ingredients: ["Flour", "Butter", "Chocolate Chips", "Brown Sugar", "Vanilla"]
  },
  {
    id: 2,
    name: "Oatmeal Raisin Heaven",
    description: "Soft and chewy oatmeal cookies loaded with plump raisins and warm cinnamon spices.",
    price: "$11.99",
    image: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=400&h=300&fit=crop",
    ingredients: ["Oats", "Raisins", "Cinnamon", "Brown Sugar", "Butter"]
  },
  {
    id: 3,
    name: "Double Chocolate Dream",
    description: "Rich chocolate cookies with cocoa powder and chocolate chips, perfect for chocolate lovers.",
    price: "$13.99",
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400&h=300&fit=crop",
    ingredients: ["Cocoa Powder", "Chocolate Chips", "Flour", "Butter", "Sugar"]
  },
  {
    id: 4,
    name: "Sugar Cookie Magic",
    description: "Soft and sweet sugar cookies with colorful sprinkles and a delicate vanilla flavor.",
    price: "$10.99",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&h=300&fit=crop",
    ingredients: ["Flour", "Sugar", "Butter", "Vanilla", "Sprinkles"]
  },
  {
    id: 5,
    name: "Peanut Butter Paradise",
    description: "Creamy peanut butter cookies with a perfect balance of sweet and salty flavors.",
    price: "$12.49",
    image: "https://images.unsplash.com/photo-1590080874088-8c57728239a8?w=400&h=300&fit=crop",
    ingredients: ["Peanut Butter", "Flour", "Brown Sugar", "Eggs", "Vanilla"]
  },
  {
    id: 6,
    name: "Snickerdoodle Sensation",
    description: "Cinnamon-sugar coated cookies with a soft center and crispy edges.",
    price: "$11.49",
    image: "https://images.unsplash.com/photo-1571115764595-644a1f56a55c?w=400&h=300&fit=crop",
    ingredients: ["Flour", "Cream of Tartar", "Cinnamon", "Sugar", "Butter"]
  }
]

const stats = [
  { number: "50K+", label: "Happy Customers" },
  { number: "100+", label: "Cookie Varieties" },
  { number: "15", label: "Years Experience" },
  { number: "24/7", label: "Fresh Baking" }
]

export default function Home() {
  const [cartCount, setCartCount] = useState(0)
  const [showCart, setShowCart] = useState(false)
  const [email, setEmail] = useState('')
  const [isSubscribed, setIsSubscribed] = useState(false)

  const addToCart = () => {
    setCartCount(prev => prev + 1)
  }

  const subscribeNewsletter = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      setIsSubscribed(true)
      setEmail('')
      setTimeout(() => setIsSubscribed(false), 3000)
    }
  }

  return (
    <>
      <Head>
        <title>Cookie Delights - Fresh Baked Cookies</title>
        <meta name="description" content="Discover the most delicious cookies made with love and premium ingredients" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      {/* Navigation */}
      <nav style={{ 
        position: 'fixed', 
        top: 0, 
        left: 0, 
        right: 0, 
        background: 'rgba(255, 255, 255, 0.95)', 
        backdropFilter: 'blur(10px)',
        zIndex: 1000,
        padding: '15px 0',
        boxShadow: '0 2px 20px rgba(0,0,0,0.1)'
      }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            style={{ fontSize: '1.8rem', fontWeight: '800', color: '#ff6b6b' }}
          >
            🍪 Cookie Delights
          </motion.div>
          <div style={{ display: 'flex', gap: '30px', alignItems: 'center' }}>
            <a href="#home" style={{ color: '#333', fontWeight: '500' }}>Home</a>
            <a href="#cookies" style={{ color: '#333', fontWeight: '500' }}>Cookies</a>
            <a href="#about" style={{ color: '#333', fontWeight: '500' }}>About</a>
            <a href="#contact" style={{ color: '#333', fontWeight: '500' }}>Contact</a>
            <button 
              onClick={() => setShowCart(!showCart)}
              style={{ 
                background: 'linear-gradient(45deg, #ff6b6b, #ff8e8e)', 
                color: 'white', 
                border: 'none', 
                padding: '10px 20px', 
                borderRadius: '25px', 
                cursor: 'pointer',
                position: 'relative'
              }}
            >
              🛒 Cart ({cartCount})
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="hero-section">
        <div className="hero-bg"></div>
        <div className="floating-cookie" style={{ fontSize: '3rem' }}>🍪</div>
        <div className="floating-cookie" style={{ fontSize: '2.5rem' }}>🍪</div>
        <div className="floating-cookie" style={{ fontSize: '2rem' }}>🍪</div>
        
        <div className="container">
          <div className="hero-content">
            <motion.h1 
              className="hero-title"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              Fresh Baked Cookies
            </motion.h1>
            <motion.p 
              className="hero-subtitle"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              Made with love, premium ingredients, and a sprinkle of magic
            </motion.p>
            <motion.div 
              className="hero-buttons"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <button className="btn" onClick={() => document.getElementById('cookies')?.scrollIntoView({ behavior: 'smooth' })}>
                Order Now
              </button>
              <button className="btn btn-secondary" onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}>
                Learn More
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Cookies Section */}
      <section id="cookies" className="section">
        <div className="container">
          <h2 className="section-title">Our Cookie Collection</h2>
          <p className="section-subtitle">
            Handcrafted with the finest ingredients and baked to perfection
          </p>
          
          <div className="grid">
            {cookies.map((cookie, index) => (
              <motion.div
                key={cookie.id}
                className="cookie-card"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <img 
                  src={cookie.image} 
                  alt={cookie.name}
                  className="cookie-image"
                />
                <h3 className="cookie-name">{cookie.name}</h3>
                <p className="cookie-description">{cookie.description}</p>
                <div className="cookie-price">{cookie.price}</div>
                <div style={{ marginBottom: '20px' }}>
                  <strong>Ingredients:</strong>
                  <div style={{ marginTop: '5px', fontSize: '0.9rem', color: '#666' }}>
                    {cookie.ingredients.join(', ')}
                  </div>
                </div>
                <button className="btn" onClick={addToCart}>
                  Add to Cart
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="container">
          <h2 className="section-title" style={{ color: 'white' }}>Why Choose Us?</h2>
          <div className="stats-grid">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                className="stat-item"
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <span className="stat-number">{stat.number}</span>
                <span className="stat-label">{stat.label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="section">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '60px', alignItems: 'center' }}>
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="section-title" style={{ textAlign: 'left', marginBottom: '30px' }}>
                Our Story
              </h2>
              <p style={{ fontSize: '1.1rem', lineHeight: '1.8', color: '#666', marginBottom: '20px' }}>
                For over 15 years, we've been crafting the perfect cookies using traditional recipes 
                passed down through generations. Our commitment to quality and freshness has made us 
                a beloved part of the community.
              </p>
              <p style={{ fontSize: '1.1rem', lineHeight: '1.8', color: '#666', marginBottom: '30px' }}>
                Every cookie is baked fresh daily using only the finest ingredients. We believe 
                that great cookies start with great ingredients and a whole lot of love.
              </p>
              <button className="btn">Read More</button>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              style={{ textAlign: 'center' }}
            >
              <div style={{ 
                fontSize: '8rem', 
                marginBottom: '20px',
                animation: 'float 3s ease-in-out infinite'
              }}>
                🍪
              </div>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '15px', color: '#333' }}>
                Fresh Daily
              </h3>
              <p style={{ color: '#666' }}>
                Baked fresh every morning to ensure maximum flavor and quality
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="newsletter-section">
        <div className="container">
          <h2 className="section-title">Stay Sweet!</h2>
          <p className="section-subtitle">
            Subscribe to our newsletter for exclusive offers and new cookie flavors
          </p>
          
          <form onSubmit={subscribeNewsletter} className="newsletter-form">
            <input
              type="email"
              placeholder="Enter your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="newsletter-input"
              required
            />
            <button type="submit" className="btn">
              Subscribe
            </button>
          </form>
          
          {isSubscribed && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              style={{ 
                marginTop: '20px', 
                color: '#4ecdc4', 
                fontWeight: '600',
                fontSize: '1.1rem'
              }}
            >
              🎉 Thank you for subscribing! Check your email for a special discount code.
            </motion.div>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="footer">
        <div className="container">
          <div style={{ marginBottom: '30px' }}>
            <h3 style={{ fontSize: '2rem', marginBottom: '20px' }}>🍪 Cookie Delights</h3>
            <p style={{ marginBottom: '20px', opacity: 0.8 }}>
              Fresh baked cookies made with love since 2008
            </p>
            <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', marginBottom: '30px' }}>
              <a href="#" style={{ color: 'white', fontSize: '1.5rem' }}>📘</a>
              <a href="#" style={{ color: 'white', fontSize: '1.5rem' }}>📷</a>
              <a href="#" style={{ color: 'white', fontSize: '1.5rem' }}>🐦</a>
              <a href="#" style={{ color: 'white', fontSize: '1.5rem' }}>📧</a>
            </div>
          </div>
          <div style={{ borderTop: '1px solid #555', paddingTop: '20px', opacity: 0.7' }}>
            <p>&copy; 2024 Cookie Delights. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* Cart Modal */}
      {showCart && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(0,0,0,0.5)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 2000
          }}
          onClick={() => setShowCart(false)}
        >
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            style={{
              background: 'white',
              padding: '40px',
              borderRadius: '20px',
              maxWidth: '400px',
              width: '90%',
              textAlign: 'center'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <h3 style={{ fontSize: '1.5rem', marginBottom: '20px', color: '#333' }}>
              Your Cart
            </h3>
            <div style={{ fontSize: '3rem', marginBottom: '20px' }}>🛒</div>
            <p style={{ marginBottom: '30px', color: '#666' }}>
              {cartCount === 0 ? 'Your cart is empty' : `You have ${cartCount} item${cartCount > 1 ? 's' : ''} in your cart`}
            </p>
            <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
              <button 
                className="btn" 
                onClick={() => setShowCart(false)}
                style={{ flex: 1 }}
              >
                Continue Shopping
              </button>
              {cartCount > 0 && (
                <button 
                  className="btn btn-secondary" 
                  onClick={() => {
                    alert('Thank you for your order! 🍪')
                    setCartCount(0)
                    setShowCart(false)
                  }}
                  style={{ flex: 1 }}
                >
                  Checkout
                </button>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </>
  )
}