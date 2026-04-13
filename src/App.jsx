import React, { useState } from 'react';
import { ShoppingCart, Menu, X, Plus, Minus, Trash2, CheckCircle2, ShieldCheck, Truck, Clock } from 'lucide-react';
import './index.css';

const PRODUCTS = [
  { id: 1, name: 'Premium Whole Coconuts (Pack of 3)', price: 15.99, img: '/coconut.png', desc: 'Freshly harvested large green coconuts straight from Oahu.' },
  { id: 2, name: 'Cold-Pressed Virgin Coconut Oil', price: 22.50, img: '/oil.png', desc: '100% organic, pure, and cold-pressed. Perfect for cooking or skin care.' },
  { id: 3, name: 'Fresh Hawaiian Coconut Water', price: 6.99, img: '/water.png', desc: 'Naturally refreshing, no added sugars. Bottled at the source.' }
];

export default function App() {
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCheckout, setIsCheckout] = useState(false);

  const addToCart = (product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, qty: item.qty + 1 } : item);
      }
      return [...prev, { ...product, qty: 1 }];
    });
    setIsCartOpen(true);
  };

  const updateQty = (id, delta) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(0, item.qty + delta);
        return { ...item, qty: newQty };
      }
      return item;
    }).filter(item => item.qty > 0));
  };

  const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
  const cartItemCount = cart.reduce((sum, item) => sum + item.qty, 0);

  const handleCheckoutSubmit = (e) => {
    e.preventDefault();
    alert('Mock Checkout Successful! Your coconuts are on their way.');
    setCart([]);
    setIsCheckout(false);
    setIsCartOpen(false);
  };

  return (
    <div className="min-h-screen">
      {/* Navbar */}
      <nav className="navbar">
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div className="brand" onClick={() => setIsCheckout(false)} style={{ cursor: 'pointer' }}>
            <span className="brand-icon">🥥</span>
            <span>Aloha Components</span>
          </div>
          
          <div className="nav-links" style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
            <a href="#products" className="nav-link">Shop</a>
            <a href="#about" className="nav-link">About Us</a>
            <a href="#trust" className="nav-link">Why Us</a>
            
            <button className="cart-toggle btn-icon" onClick={() => setIsCartOpen(true)}>
              <ShoppingCart size={24} />
              {cartItemCount > 0 && <span className="cart-badge">{cartItemCount}</span>}
            </button>
          </div>

          <button className="mobile-menu-btn btn-icon" style={{ display: 'none' }} onClick={() => setIsMobileMenuOpen(true)}>
            <Menu size={24} />
          </button>
        </div>
      </nav>

      {/* Main Content */}
      {!isCheckout ? (
        <main>
          {/* Hero Section */}
          <section className="hero" style={{ 
            backgroundImage: 'url(/hero.png)', 
            backgroundSize: 'cover', 
            backgroundPosition: 'center', 
            padding: '8rem 0',
            position: 'relative',
            color: 'white',
            textAlign: 'center'
          }}>
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.5)' }}></div>
            <div className="container" style={{ position: 'relative', zIndex: 10 }}>
              <h1 style={{ fontSize: '4rem', marginBottom: '1.5rem', textShadow: '2px 2px 4px rgba(0,0,0,0.5)' }}>
                Premium Hawaiian <span style={{ color: 'var(--color-secondary)' }}>Coconuts</span>
              </h1>
              <p style={{ fontSize: '1.25rem', maxWidth: '600px', margin: '0 auto 2rem', opacity: 0.9 }}>
                Direct from the islands to your doorstep. We supply the highest quality wholesale and retail coconut components for food, health, and beyond.
              </p>
              <a href="#products" className="btn btn-primary" style={{ fontSize: '1.2rem', padding: '1rem 2rem' }}>
                Shop Fresh Coconuts
              </a>
            </div>
          </section>

          {/* Trust Elements */}
          <section id="trust" style={{ padding: '4rem 0', backgroundColor: 'var(--color-bg-alt)' }}>
            <div className="container">
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem', textAlign: 'center' }}>
                <div style={{ padding: '2rem', backgroundColor: 'var(--color-bg)', borderRadius: 'var(--radius-lg)' }}>
                  <Truck size={48} className="mx-auto text-primary" style={{ margin: '0 auto 1rem', color: 'var(--color-primary)' }} />
                  <h3 style={{ marginBottom: '0.5rem' }}>Fast Island Shipping</h3>
                  <p style={{ color: 'var(--color-text-light)' }}>2-day air delivery available to the mainland USA to ensure freshness.</p>
                </div>
                <div style={{ padding: '2rem', backgroundColor: 'var(--color-bg)', borderRadius: 'var(--radius-lg)' }}>
                  <ShieldCheck size={48} className="mx-auto text-primary" style={{ margin: '0 auto 1rem', color: 'var(--color-primary)' }} />
                  <h3 style={{ marginBottom: '0.5rem' }}>100% Certified Organic</h3>
                  <p style={{ color: 'var(--color-text-light)' }}>Sourced from verified farms. No pesticides, just pure Hawaiian sunshine.</p>
                </div>
                <div style={{ padding: '2rem', backgroundColor: 'var(--color-bg)', borderRadius: 'var(--radius-lg)' }}>
                  <Clock size={48} className="mx-auto text-primary" style={{ margin: '0 auto 1rem', color: 'var(--color-primary)' }} />
                  <h3 style={{ marginBottom: '0.5rem' }}>Freshness Guaranteed</h3>
                  <p style={{ color: 'var(--color-text-light)' }}>Harvested on Monday, delivered by Wednesday. You can taste the difference.</p>
                </div>
              </div>
            </div>
          </section>

          {/* Products Grid */}
          <section id="products" style={{ padding: '5rem 0' }}>
            <div className="container">
              <h2 style={{ fontSize: '2.5rem', textAlign: 'center', marginBottom: '3rem', color: 'var(--color-primary-dark)' }}>Our Fresh Components</h2>
              
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2.5rem' }}>
                {PRODUCTS.map(product => (
                  <div key={product.id} style={{ 
                    backgroundColor: 'var(--color-bg-alt)', 
                    borderRadius: 'var(--radius-lg)', 
                    overflow: 'hidden',
                    boxShadow: 'var(--shadow-md)',
                    transition: 'var(--transition)',
                    cursor: 'pointer'
                  }} className="product-card">
                    <div style={{ height: '250px', backgroundColor: '#f1f5f9', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' }}>
                      <img src={product.img} alt={product.name} style={{ maxHeight: '100%', objectFit: 'contain' }} />
                    </div>
                    <div style={{ padding: '1.5rem' }}>
                      <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>{product.name}</h3>
                      <p style={{ color: 'var(--color-text-light)', fontSize: '0.9rem', marginBottom: '1.5rem', minHeight: '60px' }}>
                        {product.desc}
                      </p>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--color-primary-dark)' }}>${product.price.toFixed(2)}</span>
                        <button onClick={() => addToCart(product)} className="btn btn-primary" style={{ padding: '0.5rem 1rem' }}>
                          Add to Cart
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

        </main>
      ) : (
        /* Checkout View */
        <main className="container" style={{ padding: '4rem 1.5rem', maxWidth: '800px' }}>
          <h2 style={{ fontSize: '2.5rem', marginBottom: '2rem', color: 'var(--color-primary-dark)' }}>Secure Checkout</h2>
          
          <div style={{ display: 'grid', gap: '2rem' }}>
            <div style={{ backgroundColor: 'white', padding: '2rem', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-md)' }}>
              <h3 style={{ marginBottom: '1.5rem', borderBottom: '1px solid var(--color-border)', paddingBottom: '0.5rem' }}>Order Summary</h3>
              {cart.map(item => (
                <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                  <span>{item.qty}x {item.name}</span>
                  <span style={{ fontWeight: 600 }}>${(item.price * item.qty).toFixed(2)}</span>
                </div>
              ))}
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '1.5rem', paddingTop: '1rem', borderTop: '2px dashed var(--color-border)', fontSize: '1.25rem', fontWeight: 700 }}>
                <span>Total</span>
                <span style={{ color: 'var(--color-primary)' }}>${cartTotal.toFixed(2)}</span>
              </div>
            </div>

            <form onSubmit={handleCheckoutSubmit} style={{ backgroundColor: 'white', padding: '2rem', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-md)' }}>
              <h3 style={{ marginBottom: '1.5rem' }}>Shipping Details</h3>
              <div style={{ display: 'grid', gap: '1rem' }}>
                <input type="text" placeholder="Full Name" required style={inputStyle} />
                <input type="email" placeholder="Email Address" required style={inputStyle} />
                <input type="text" placeholder="Shipping Address" required style={inputStyle} />
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <input type="text" placeholder="City" required style={inputStyle} />
                  <input type="text" placeholder="Zip Code" required style={inputStyle} />
                </div>
              </div>
              
              <h3 style={{ marginBottom: '1.5rem', marginTop: '2rem' }}>Payment</h3>
              <div style={{ display: 'grid', gap: '1rem' }}>
                <input type="text" placeholder="Card Number" required style={inputStyle} />
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <input type="text" placeholder="MM/YY" required style={inputStyle} />
                  <input type="text" placeholder="CVC" required style={inputStyle} />
                </div>
              </div>

              <div style={{ marginTop: '3rem', display: 'flex', gap: '1rem' }}>
                <button type="button" onClick={() => setIsCheckout(false)} className="btn btn-outline" style={{ flex: 1 }}>Back to Cart</button>
                <button type="submit" className="btn btn-primary" style={{ flex: 2, fontSize: '1.2rem' }}>Place Order (${cartTotal.toFixed(2)})</button>
              </div>
            </form>
          </div>
        </main>
      )}

      {/* Footer */}
      <footer id="about" style={{ backgroundColor: 'var(--color-text)', color: 'white', padding: '4rem 0 2rem' }}>
        <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '3rem', marginBottom: '3rem' }}>
          <div>
            <div className="brand" style={{ color: 'white', marginBottom: '1rem' }}>
              <span className="brand-icon">🥥</span>
              <span>Aloha Components</span>
            </div>
            <p style={{ color: '#94a3b8', marginBottom: '1rem' }}>Providing the world's freshest coconuts directly from the heart of Hawaii. Quality you can trust.</p>
          </div>
          <div>
            <h4 style={{ fontSize: '1.2rem', marginBottom: '1rem' }}>Contact Us</h4>
            <p style={{ color: '#94a3b8', marginBottom: '0.5rem' }}>123 Waikiki Blvd, Honolulu, HI 96815</p>
            <p style={{ color: '#94a3b8', marginBottom: '0.5rem' }}>support@alohacomponents.com</p>
            <p style={{ color: '#94a3b8', marginBottom: '0.5rem' }}>1 (800) 555-COCO</p>
          </div>
        </div>
        <div style={{ textAlign: 'center', color: '#64748b', borderTop: '1px solid #334155', paddingTop: '2rem' }}>
          &copy; 2026 Aloha Components Trading. All Rights Reserved.
        </div>
      </footer>

      {/* Slide-out Cart */}
      {isCartOpen && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 100, display: 'flex', justifyContent: 'flex-end' }}>
          {/* Backdrop */}
          <div onClick={() => setIsCartOpen(false)} style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(4px)' }}></div>
          
          {/* Cart Drawer */}
          <div style={{ position: 'relative', width: '100%', maxWidth: '400px', backgroundColor: 'white', height: '100%', display: 'flex', flexDirection: 'column', boxShadow: 'var(--shadow-xl)', animation: 'slideIn 0.3s ease-out' }}>
            <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--color-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h2 style={{ fontSize: '1.5rem' }}>Your Cart ({cartItemCount})</h2>
              <button onClick={() => setIsCartOpen(false)} className="btn-icon"><X size={24} /></button>
            </div>

            <div style={{ flex: 1, overflowY: 'auto', padding: '1.5rem' }}>
              {cart.length === 0 ? (
                <div style={{ textAlign: 'center', color: 'var(--color-text-light)', marginTop: '3rem' }}>
                  <ShoppingCart size={48} style={{ margin: '0 auto 1rem', opacity: 0.2 }} />
                  <p>Your cart is empty.</p>
                  <button onClick={() => setIsCartOpen(false)} className="btn btn-outline" style={{ marginTop: '1.5rem' }}>Continue Shopping</button>
                </div>
              ) : (
                <div style={{ display: 'grid', gap: '1.5rem' }}>
                  {cart.map(item => (
                    <div key={item.id} style={{ display: 'flex', gap: '1rem' }}>
                      <img src={item.img} alt={item.name} style={{ width: '80px', height: '80px', objectFit: 'contain', backgroundColor: 'var(--color-bg)', borderRadius: 'var(--radius-md)' }} />
                      <div style={{ flex: 1 }}>
                        <h4 style={{ fontSize: '1rem', marginBottom: '0.25rem' }}>{item.name}</h4>
                        <div style={{ fontWeight: 'bold', color: 'var(--color-primary-dark)', marginBottom: '0.5rem' }}>${item.price.toFixed(2)}</div>
                        
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                          <div style={{ display: 'flex', alignItems: 'center', backgroundColor: 'var(--color-bg)', borderRadius: 'var(--radius-full)', border: '1px solid var(--color-border)' }}>
                            <button onClick={() => updateQty(item.id, -1)} style={{ padding: '0.25rem 0.5rem', color: 'var(--color-text-light)' }}><Minus size={16} /></button>
                            <span style={{ width: '20px', textAlign: 'center', fontWeight: 'bold' }}>{item.qty}</span>
                            <button onClick={() => updateQty(item.id, 1)} style={{ padding: '0.25rem 0.5rem', color: 'var(--color-text-light)' }}><Plus size={16} /></button>
                          </div>
                          <button onClick={() => updateQty(item.id, -item.qty)} style={{ color: '#ef4444' }} title="Remove item"><Trash2 size={18} /></button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {cart.length > 0 && (
              <div style={{ padding: '1.5rem', borderTop: '1px solid var(--color-border)', backgroundColor: 'var(--color-bg)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem', fontSize: '1.25rem', fontWeight: 'bold' }}>
                  <span>Subtotal</span>
                  <span>${cartTotal.toFixed(2)}</span>
                </div>
                <button 
                  className="btn btn-primary" 
                  style={{ width: '100%', padding: '1rem', fontSize: '1.1rem' }}
                  onClick={() => { setIsCartOpen(false); setIsCheckout(true); }}
                >
                  Proceed to Checkout <CheckCircle2 size={20} style={{ marginLeft: '0.5rem' }} />
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

const inputStyle = {
  width: '100%',
  padding: '0.75rem 1rem',
  border: '1px solid var(--color-border)',
  borderRadius: 'var(--radius-md)',
  fontSize: '1rem',
  fontFamily: 'inherit',
  outline: 'none',
  transition: 'var(--transition)'
};
