import { useState } from 'react'

function Home({ navigate }) {
    // FAQ Accordion State
    const [openFaq, setOpenFaq] = useState(0)

    // Interactive Calculator State
    const [dailyCoffee, setDailyCoffee] = useState(5)
    const [diningOut, setDiningOut] = useState(35)

    const faqItems = [
        {
            q: "What is Expense Tracker and who is it for?",
            a: "Expense Tracker is an application that helps users record and track their daily expenses, organize them by category, and monitor how much they spend over time. It provides a clear overview of spending habits, helping individuals, freelancers, and families better manage their budget and control expenses."
        },
        {
            q: "How does organizing expenses by category help me save?",
            a: "When you categorize purchases into Food, Housing, Utilities, Transportation, and Leisure, you immediately see where the majority of your cash goes. This allows you to spot avoidable money leaks and allocate savings to what truly matters."
        },
        {
            q: "Can I monitor my spending trends over time?",
            a: "Yes! Expense Tracker tracks your transaction history day-by-day, week-by-week, and month-by-month so you can observe seasonal spikes and measure improvements in your savings rate."
        },
        {
            q: "Is my personal financial data private and secure?",
            a: "Absolutely. Your records are completely private. We never share, sell, or monitor your personal financial logs with third parties."
        }
    ]

    return (
        <div>
            {/* Top Navigation Bar */}
            <header className="navbar">
                <div className="container nav-content">
                    <div onClick={() => navigate('/')} className="brand-logo">
                        <div className="brand-icon">
                            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M21 12V7H5a2 2 0 0 1 0-4h14v4" />
                                <path d="M3 5v14a2 2 0 0 0 2 2h16v-5" />
                                <path d="M18 12a2 2 0 0 0 0 4h4v-4Z" />
                            </svg>
                        </div>
                        <span>Finora</span>
                    </div>

                    <ul className="nav-menu">
                        <li><a href="#what-is-it" className="nav-link">What Is It?</a></li>
                        <li><a href="#categories" className="nav-link">Categories</a></li>
                        <li><a href="#calculator" className="nav-link">Savings Calculator</a></li>
                        <li><a href="#faq" className="nav-link">FAQ</a></li>
                    </ul>

                    <div className="nav-actions">
                        <button onClick={() => navigate('/login')} className="btn btn-ghost">
                            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
                                <polyline points="10 17 15 12 10 7" />
                                <line x1="15" y1="12" x2="3" y2="12" />
                            </svg>
                            <span>Log In</span>
                        </button>
                        <button onClick={() => navigate('/register')} className="btn btn-green">
                            <span>Get Started</span>
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                <line x1="5" y1="12" x2="19" y2="12" />
                                <polyline points="12 5 19 12 12 19" />
                            </svg>
                        </button>
                    </div>
                </div>
            </header>

            {/* Hero Section (Split Layout matching reference) */}
            <section className="hero-section">
                <div className="container">
                    <div className="hero-grid">
                        
                        {/* Left Column: Headline, Definition, CTA */}
                        <div>
                            <div className="hero-tag">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                                    <polyline points="20 6 9 17 4 12" />
                                </svg>
                                Personal Expense & Budgeting
                            </div>

                            <h1 className="hero-title">
                                Gain Complete Clarity Over <br />
                                <span className="gradient-text">Every Dollar You Spend.</span>
                            </h1>

                            <button onClick={() => navigate('/register')} className="hero-cta-btn">
                                <span>Get Started Free</span>
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                                    <line x1="5" y1="12" x2="19" y2="12" />
                                    <polyline points="12 5 19 12 12 19" />
                                </svg>
                            </button>
                        </div>

                        {/* Right Column: Phone Mockup with Floating Insight Cards */}
                        <div className="phone-mockup-wrapper">
                            
                            {/* Floating Card Top-Left */}
                            <div className="floating-card-top-left">
                                <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: 'rgba(16, 185, 129, 0.15)', color: '#10b981', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                                        <polyline points="20 6 9 17 4 12" />
                                    </svg>
                                </div>
                                <div>
                                    <div style={{ fontSize: '0.85rem', fontWeight: 800, color: '#10b981' }}>+$480 Saved</div>
                                    <div style={{ fontSize: '0.7rem', color: '#9ca3af' }}>Under monthly budget</div>
                                </div>
                            </div>

                            {/* Center Phone Frame */}
                            <div className="phone-frame">
                                <div className="phone-notch"></div>

                                {/* Phone Balance Card */}
                                <div className="phone-balance-card">
                                    <div className="phone-balance-label">August Total Spent</div>
                                    <div className="phone-balance-val">$1,248.60</div>
                                    <span className="phone-balance-badge">✓ Under $1,800 Limit</span>
                                </div>

                                <div className="phone-list-title">Daily Transactions</div>

                                {/* Phone Transaction Items */}
                                <ul className="phone-transactions">
                                    <li className="phone-tx-item">
                                        <div className="phone-tx-left">
                                            <div className="phone-tx-icon">
                                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                    <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
                                                    <path d="M3 6h18" />
                                                    <path d="M16 10a4 4 0 0 1-8 0" />
                                                </svg>
                                            </div>
                                            <div>
                                                <div className="phone-tx-name">Supermarket Groceries</div>
                                                <div className="phone-tx-sub">Food & Dining • Today</div>
                                            </div>
                                        </div>
                                        <div className="phone-tx-amt">-$48.50</div>
                                    </li>

                                    <li className="phone-tx-item">
                                        <div className="phone-tx-left">
                                            <div className="phone-tx-icon">
                                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                                                </svg>
                                            </div>
                                            <div>
                                                <div className="phone-tx-name">Electricity Bill</div>
                                                <div className="phone-tx-sub">Utilities • Yesterday</div>
                                            </div>
                                        </div>
                                        <div className="phone-tx-amt">-$92.00</div>
                                    </li>

                                    <li className="phone-tx-item">
                                        <div className="phone-tx-left">
                                            <div className="phone-tx-icon">
                                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                    <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2" />
                                                    <circle cx="7" cy="17" r="2" />
                                                    <path d="M9 17h6" />
                                                    <circle cx="17" cy="17" r="2" />
                                                </svg>
                                            </div>
                                            <div>
                                                <div className="phone-tx-name">Fuel & Gas</div>
                                                <div className="phone-tx-sub">Transportation • Aug 22</div>
                                            </div>
                                        </div>
                                        <div className="phone-tx-amt">-$45.00</div>
                                    </li>

                                    <li className="phone-tx-item">
                                        <div className="phone-tx-left">
                                            <div className="phone-tx-icon">
                                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                    <path d="M18 8h1a4 4 0 0 1 0 8h-1" />
                                                    <path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z" />
                                                    <line x1="6" y1="1" x2="6" y2="4" />
                                                    <line x1="10" y1="1" x2="10" y2="4" />
                                                    <line x1="14" y1="1" x2="14" y2="4" />
                                                </svg>
                                            </div>
                                            <div>
                                                <div className="phone-tx-name">Morning Espresso</div>
                                                <div className="phone-tx-sub">Dining • Aug 21</div>
                                            </div>
                                        </div>
                                        <div className="phone-tx-amt">-$6.50</div>
                                    </li>
                                </ul>
                            </div>

                            {/* Floating Card Bottom-Right */}
                            <div className="floating-card-bottom-right">
                                <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#9ca3af', textTransform: 'uppercase', marginBottom: '0.4rem' }}>Weekly Trend</div>
                                <div style={{ display: 'flex', alignItems: 'flex-end', gap: '0.4rem', height: '36px' }}>
                                    <div style={{ width: '8px', height: '18px', background: '#374151', borderRadius: '2px' }}></div>
                                    <div style={{ width: '8px', height: '28px', background: '#374151', borderRadius: '2px' }}></div>
                                    <div style={{ width: '8px', height: '22px', background: '#374151', borderRadius: '2px' }}></div>
                                    <div style={{ width: '8px', height: '14px', background: '#10b981', borderRadius: '2px' }}></div>
                                    <div style={{ width: '8px', height: '32px', background: '#10b981', borderRadius: '2px' }}></div>
                                </div>
                                <div style={{ fontSize: '0.725rem', color: '#10b981', fontWeight: 700, marginTop: '0.35rem' }}>-24% vs Last Week</div>
                            </div>

                        </div>

                    </div>

                    {/* Bottom Social Proof & Key Metrics Bar (Matching reference) */}
                    <div className="proof-metrics-bar">
                        <div className="proof-badges-grid">
                            <div className="proof-badge-item">
                                <div className="proof-badge-icon">
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                                        <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                                    </svg>
                                </div>
                                <div>
                                    <div className="proof-badge-title">100% Private</div>
                                    <div className="proof-badge-sub">Encrypted local records</div>
                                </div>
                            </div>

                            <div className="proof-badge-item">
                                <div className="proof-badge-icon">
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                                        <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                                    </svg>
                                </div>
                                <div>
                                    <div className="proof-badge-title">Instant Logging</div>
                                    <div className="proof-badge-sub">Record in seconds</div>
                                </div>
                            </div>

                            <div className="proof-badge-item">
                                <div className="proof-badge-icon">
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" />
                                        <line x1="7" y1="7" x2="7.01" y2="7" />
                                    </svg>
                                </div>
                                <div>
                                    <div className="proof-badge-title">Smart Categories</div>
                                    <div className="proof-badge-sub">Organized spending</div>
                                </div>
                            </div>
                        </div>

                        <div className="metrics-row">
                            <div className="metric-item">
                                <div className="metric-num">6+</div>
                                <div className="metric-label">Categories</div>
                            </div>
                            <div className="metric-item">
                                <div className="metric-num">100%</div>
                                <div className="metric-label">Data Privacy</div>
                            </div>
                        </div>
                    </div>

                </div>
            </section>

            {/* 4 Core Pillars Overview */}
            <section className="section-padding" id="what-is-it">
                <div className="container">
                    <div className="section-header">
                        <span className="section-pill">Detailed Breakdown</span>
                        <h2 className="section-title">What is Expense Tracker?</h2>
                        <p className="section-desc">
                            A comprehensive, intuitive solution engineered to transform everyday financial chaos into organized, actionable habits.
                        </p>
                    </div>

                    <div className="deep-dive-grid">
                        <div className="deep-dive-card">
                            <div className="deep-dive-icon">
                                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                                    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                                    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                                </svg>
                            </div>
                            <h3 className="deep-dive-title">1. Record Daily Expenses</h3>
                            <p className="deep-dive-text">
                                Effortlessly record every transaction as it occurs. Capture the merchant, purchase amount, date, payment method, and personal notes without cumbersome spreadsheet formulas.
                            </p>
                        </div>

                        <div className="deep-dive-card">
                            <div className="deep-dive-icon">
                                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                                    <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" />
                                    <line x1="7" y1="7" x2="7.01" y2="7" />
                                </svg>
                            </div>
                            <h3 className="deep-dive-title">2. Organize by Category</h3>
                            <p className="deep-dive-text">
                                Group all expenses into logical categories (Groceries, Housing, Transport, Subscriptions, Dining). Categorization gives you an instant breakdown of essential needs versus discretionary wants.
                            </p>
                        </div>

                        <div className="deep-dive-card">
                            <div className="deep-dive-icon">
                                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                                    <circle cx="12" cy="12" r="10" />
                                    <polyline points="12 6 12 12 14 14" />
                                </svg>
                            </div>
                            <h3 className="deep-dive-title">3. Monitor Spending Over Time</h3>
                            <p className="deep-dive-text">
                                Keep historical records across days, weeks, months, and years. Compare your spending patterns over time to understand where seasonal spikes occur and track your progress.
                            </p>
                        </div>

                        <div className="deep-dive-card">
                            <div className="deep-dive-icon">
                                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                                    <line x1="18" y1="20" x2="18" y2="10" />
                                    <line x1="12" y1="20" x2="12" y2="4" />
                                    <line x1="6" y1="20" x2="6" y2="14" />
                                </svg>
                            </div>
                            <h3 className="deep-dive-title">4. Manage & Control Budget</h3>
                            <p className="deep-dive-text">
                                Set budget limits per category, detect runaway spending early, and build lasting financial discipline that converts lost cash into real personal savings.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Categories Section */}
            <section className="section-padding categories-section" id="categories">
                <div className="container">
                    <div className="section-header">
                        <span className="section-pill">Structured Categories</span>
                        <h2 className="section-title">Organize Every Type of Expense</h2>
                        <p className="section-desc">
                            Group your daily spending into meaningful categories for crystal-clear clarity.
                        </p>
                    </div>

                    <div className="categories-grid">
                        <div className="category-card">
                            <div className="category-icon-box">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M18 8h1a4 4 0 0 1 0 8h-1" />
                                    <path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z" />
                                    <line x1="6" y1="1" x2="6" y2="4" />
                                    <line x1="10" y1="1" x2="10" y2="4" />
                                    <line x1="14" y1="1" x2="14" y2="4" />
                                </svg>
                            </div>
                            <h3 className="category-name">Food & Dining</h3>
                            <p className="category-sub">Groceries, cafes & dining</p>
                        </div>

                        <div className="category-card">
                            <div className="category-icon-box">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2" />
                                    <circle cx="7" cy="17" r="2" />
                                    <path d="M9 17h6" />
                                    <circle cx="17" cy="17" r="2" />
                                </svg>
                            </div>
                            <h3 className="category-name">Transportation</h3>
                            <p className="category-sub">Fuel, transit & rides</p>
                        </div>

                        <div className="category-card">
                            <div className="category-icon-box">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                                </svg>
                            </div>
                            <h3 className="category-name">Bills & Utilities</h3>
                            <p className="category-sub">Electricity, gas & internet</p>
                        </div>

                        <div className="category-card">
                            <div className="category-icon-box">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" /><path d="M3 6h18" /><path d="M16 10a4 4 0 0 1-8 0" />
                                </svg>
                            </div>
                            <h3 className="category-name">Shopping</h3>
                            <p className="category-sub">Clothing, tech & gear</p>
                        </div>

                        <div className="category-card">
                            <div className="category-icon-box">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <rect x="2" y="2" width="20" height="20" rx="2.18" ry="2.18" />
                                    <line x1="7" y1="2" x2="7" y2="22" />
                                    <line x1="17" y1="2" x2="17" y2="22" />
                                    <line x1="2" y1="12" x2="22" y2="12" />
                                    <line x1="2" y1="7" x2="7" y2="7" />
                                    <line x1="2" y1="17" x2="7" y2="17" />
                                    <line x1="17" y1="17" x2="22" y2="17" />
                                    <line x1="17" y1="7" x2="22" y2="7" />
                                </svg>
                            </div>
                            <h3 className="category-name">Entertainment</h3>
                            <p className="category-sub">Movies, gaming & events</p>
                        </div>

                        <div className="category-card">
                            <div className="category-icon-box">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
                                </svg>
                            </div>
                            <h3 className="category-name">Health & Care</h3>
                            <p className="category-sub">Medical & wellness</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Savings Calculator Widget */}
            <section className="section-padding" id="calculator">
                <div className="container">
                    <div className="section-header">
                        <span className="section-pill">Interactive Spending Calculator</span>
                        <h2 className="section-title">See How Small Daily Habits Add Up</h2>
                        <p className="section-desc">Small everyday expenses can compound into thousands of dollars a year without you noticing.</p>
                    </div>

                    <div style={{
                        background: 'var(--black-card)',
                        border: '1px solid var(--border-dark)',
                        borderRadius: 'var(--radius-xl)',
                        padding: '2.5rem',
                        maxWidth: '850px',
                        margin: '0 auto',
                        boxShadow: 'var(--shadow-card)'
                    }}>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginBottom: '2rem' }}>
                            <div>
                                <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: 700, color: '#fff', marginBottom: '0.5rem' }}>
                                    Daily Coffee & Snacks ($/day): ${dailyCoffee}
                                </label>
                                <input 
                                    type="range" 
                                    min="0" 
                                    max="25" 
                                    value={dailyCoffee} 
                                    onChange={(e) => setDailyCoffee(Number(e.target.value))}
                                    style={{ width: '100%', accentColor: '#10b981', cursor: 'pointer' }}
                                />
                                <div style={{ fontSize: '0.8rem', color: '#9ca3af', marginTop: '0.25rem' }}>${(dailyCoffee * 30).toFixed(0)} per month</div>
                            </div>

                            <div>
                                <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: 700, color: '#fff', marginBottom: '0.5rem' }}>
                                    Weekly Dining Out & Takeout ($/week): ${diningOut}
                                </label>
                                <input 
                                    type="range" 
                                    min="0" 
                                    max="150" 
                                    value={diningOut} 
                                    onChange={(e) => setDiningOut(Number(e.target.value))}
                                    style={{ width: '100%', accentColor: '#10b981', cursor: 'pointer' }}
                                />
                                <div style={{ fontSize: '0.8rem', color: '#9ca3af', marginTop: '0.25rem' }}>${(diningOut * 4.33).toFixed(0)} per month</div>
                            </div>
                        </div>

                        <div style={{
                            background: 'var(--black-surface)',
                            border: '1px solid #232732',
                            borderRadius: '12px',
                            padding: '1.5rem',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            flexWrap: 'wrap',
                            gap: '1rem'
                        }}>
                            <div>
                                <div style={{ fontSize: '0.85rem', color: '#9ca3af', textTransform: 'uppercase', fontWeight: 700 }}>Estimated Yearly Total</div>
                                <div style={{ fontSize: '2rem', fontWeight: 800, color: '#34d399' }}>
                                    ${((dailyCoffee * 365) + (diningOut * 52)).toLocaleString()} / year
                                </div>
                            </div>
                            <button onClick={() => navigate('/register')} className="btn btn-green">
                                Start Tracking These Now
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            {/* FAQ Section */}
            <section className="section-padding" id="faq" style={{ background: '#0a0c10', borderTop: '1px solid #232732' }}>
                <div className="container">
                    <div className="section-header">
                        <span className="section-pill">Frequently Asked Questions</span>
                        <h2 className="section-title">Everything You Need to Know</h2>
                        <p className="section-desc">Got questions about Expense Tracker? Here are the answers.</p>
                    </div>

                    <div className="faq-list">
                        {faqItems.map((item, idx) => (
                            <div key={idx} className={`faq-item ${openFaq === idx ? 'open' : ''}`}>
                                <div className="faq-question" onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}>
                                    <span>{item.q}</span>
                                    <span style={{ color: '#10b981', fontSize: '1.25rem' }}>{openFaq === idx ? '−' : '+'}</span>
                                </div>
                                {openFaq === idx && (
                                    <div className="faq-answer">
                                        {item.a}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Banner */}
            <section className="cta-section">
                <div className="container">
                    <div className="cta-card">
                        <h2 className="cta-title">Ready to take control of your expenses?</h2>
                        <p className="cta-desc">
                            Join ExpenseTracker today to record daily purchases, organize by category, and monitor your financial journey with complete peace of mind.
                        </p>
                        <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
                            <button onClick={() => navigate('/register')} className="btn btn-green btn-large">
                                Create Free Account
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                                    <line x1="5" y1="12" x2="19" y2="12" />
                                    <polyline points="12 5 19 12 12 19" />
                                </svg>
                            </button>
                            <button onClick={() => navigate('/login')} className="btn btn-outline btn-large">
                                Log In to Account
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer>
                <div className="container">
                    <div className="footer-grid">
                        <div className="footer-brand">
                            <h3>
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                                    <path d="M21 12V7H5a2 2 0 0 1 0-4h14v4" />
                                    <path d="M3 5v14a2 2 0 0 0 2 2h16v-5" />
                                    <path d="M18 12a2 2 0 0 0 0 4h4v-4Z" />
                                </svg>
                                ExpenseTracker
                            </h3>
                            <p>
                                Expense Tracker is an application that helps users record and track their daily expenses, organize them by category, and monitor how much they spend over time.
                            </p>
                        </div>

                        <div className="footer-col">
                            <h4>Explore</h4>
                            <ul className="footer-links">
                                <li><a href="#what-is-it">What is Expense Tracker?</a></li>
                                <li><a href="#categories">Categories</a></li>
                                <li><a href="#calculator">Savings Calculator</a></li>
                                <li><a href="#faq">FAQ</a></li>
                            </ul>
                        </div>

                        <div className="footer-col">
                            <h4>Account</h4>
                            <ul className="footer-links">
                                <li><a onClick={() => navigate('/login')}>Log In</a></li>
                                <li><a onClick={() => navigate('/register')}>Create Account</a></li>
                                <li><a onClick={() => navigate('/forget-password')}>Reset Password</a></li>
                            </ul>
                        </div>
                    </div>

                    <div className="footer-bottom">
                        <p>&copy; {new Date().getFullYear()} ExpenseTracker. All rights reserved. Keep your expenses organized effortlessly.</p>
                    </div>
                </div>
            </footer>
        </div>
    )
}

export default Home
