import React from 'react';
import './App.css';
import coffeeLogo from './assets/coffee.svg';

function App() {
  return (
    <div className="App">
      {/* Header Section */}
      <header className="header">
        <img src={coffeeLogo} alt="Bean Haven Coffee logo" className="logo" />
        <h1>☕ Bean Haven Coffee</h1>
        <p className="tagline">Artisanal Coffee & Cozy Atmosphere</p>
      </header>

      {/* Main Content */}
      <main className="main-content">
        <section className="intro-section">
          <h2>Welcome to Your Perfect Coffee Experience</h2>
          <p>
            Discover handcrafted coffee, freshly baked pastries, and a warm, inviting space 
            to work, relax, or connect with friends. Every cup tells a story.
          </p>
        </section>

        {/* Coffee Menu Section */}
        <section className="menu-section">
          <h2>Our Signature Drinks</h2>
          
          <div className="menu-item">
            <h3>Haven Latte</h3>
            <p>Espresso with steamed milk and a hint of vanilla</p>
            <p className="price">$4.50</p>
          </div>

          <div className="menu-item">
            <h3>Mocha Dream</h3>
            <p>Rich chocolate with espresso and whipped cream</p>
            <p className="price">$5.00</p>
          </div>

          <div className="menu-item">
            <h3>Caramel Cloud</h3>
            <p>Caramel-infused cold brew with cream foam</p>
            <p className="price">$5.25</p>
          </div>

          <div className="menu-item">
            <h3>Classic Cappuccino</h3>
            <p>Traditional espresso with equal parts steamed milk and foam</p>
            <p className="price">$4.25</p>
          </div>
        </section>

        {/* Visit Us Section */}
        <section className="visit-section">
          <h2>Visit Us</h2>
          <p><strong>Location:</strong> 123 Coffee Street, Brew City</p>
          <p><strong>Hours:</strong> Monday-Friday: 7AM-8PM | Weekend: 8AM-9PM</p>
          <p><strong>Phone:</strong> (555) 123-COFFEE</p>
        </section>

        {/* Future Features Section */}
        <section className="features-section">
          <h2>Coming Soon to Our Website</h2>
          <ul>
            <li>Online ordering system</li>
            <li>Loyalty program with rewards</li>
            <li>Virtual coffee tasting events</li>
            <li>Custom blend builder</li>
            <li>Behind-the-scenes blog</li>
          </ul>
        </section>
      </main>

      {/* Footer */}
      <footer className="footer">
        <p>© 2023 Bean Haven Coffee. All rights reserved.</p>
        <p>Follow our journey on social media: @beanhavendream</p>
      </footer>
    </div>
  );
}

export default App;