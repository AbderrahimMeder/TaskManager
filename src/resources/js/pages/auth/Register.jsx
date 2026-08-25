import { useState } from 'react'

function Register({ navigate }) {
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [passwordConfirmation, setPasswordConfirmation] = useState('')
    const [terms, setTerms] = useState(false)
    const [loading, setLoading] = useState(false)
    const [errorMessage, setErrorMessage] = useState('')

    const fetchRegister = async () => {
        setLoading(true)
        setErrorMessage('')
        try {
            const response = await fetch('/api/register', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify({
                    name,
                    email,
                    password,
                    password_confirmation: passwordConfirmation
                })
            })
            const data = await response.json()
            if (!data.success) {
                setErrorMessage(data.message || 'Registration failed. Please check your information.')
                setLoading(false)
                return
            }
            setLoading(false)
            navigate('/login')
        } catch (error) {
            setErrorMessage('An unexpected error occurred. Please try again.')
            setLoading(false)
        }
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        if (password !== passwordConfirmation) {
            setErrorMessage("Passwords do not match!")
            return
        }
        fetchRegister()
    }

    return (
        <div className="min-h-screen flex flex-col justify-between bg-[#07080b] bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(16,185,129,0.15),rgba(255,255,255,0))] text-[#f3f4f6]">
            {/* Top Simple Bar */}
            <header className="w-full px-6 sm:px-12 py-6 flex items-center justify-between">
                <a
                    href="/"
                    onClick={(e) => { e.preventDefault(); navigate('/'); }}
                    className="flex items-center gap-3 text-white font-extrabold text-xl tracking-tight no-underline hover:opacity-90 transition-opacity"
                >
                    <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-400 to-emerald-600 text-black flex items-center justify-center shadow-lg shadow-emerald-500/25">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M21 12V7H5a2 2 0 0 1 0-4h14v4" />
                            <path d="M3 5v14a2 2 0 0 0 2 2h16v-5" />
                            <path d="M18 12a2 2 0 0 0 0 4h4v-4Z" />
                        </svg>
                    </div>
                    <span>Finora</span>
                </a>

                <a
                    href="/"
                    onClick={(e) => { e.preventDefault(); navigate('/'); }}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-gray-400 hover:text-emerald-400 transition-colors no-underline"
                >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="19" y1="12" x2="5" y2="12"></line>
                        <polyline points="12 19 5 12 12 5"></polyline>
                    </svg>
                    <span>Back to Home</span>
                </a>
            </header>

            {/* Main Register Form Section */}
            <main className="flex-1 flex items-center justify-center px-4 py-8">
                <div className="w-full max-w-md bg-[#101217] border border-[#222632] rounded-2xl p-8 sm:p-10 shadow-2xl shadow-black/80 relative">
                    <div className="text-center mb-8">
                        <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mb-2">Create Account</h1>
                        <p className="text-sm text-gray-400">Start tracking and organizing your daily expenses</p>
                    </div>

                    {errorMessage && (
                        <div className="mb-6 p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 text-sm flex items-center gap-2.5">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">
                                <circle cx="12" cy="12" r="10" />
                                <line x1="12" y1="8" x2="12" y2="12" />
                                <line x1="12" y1="16" x2="12.01" y2="16" />
                            </svg>
                            <span>{errorMessage}</span>
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                        {/* Name Input */}
                        <div className="flex flex-col gap-2">
                            <label className="text-xs sm:text-sm font-semibold text-gray-300" htmlFor="name">Full Name</label>
                            <div className="relative flex items-center">
                                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-500">
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path>
                                        <circle cx="12" cy="7" r="4"></circle>
                                    </svg>
                                </div>
                                <input
                                    type="text"
                                    id="name"
                                    className="w-full pl-10 pr-4 py-3 bg-[#171920] border border-[#222632] rounded-xl text-white text-sm placeholder-gray-500 focus:outline-none focus:border-emerald-500 focus:bg-[#14171e] focus:ring-2 focus:ring-emerald-500/20 transition-all"
                                    placeholder="Alex Morgan"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    required
                                    autoFocus
                                />
                            </div>
                        </div>

                        {/* Email Input */}
                        <div className="flex flex-col gap-2">
                            <label className="text-xs sm:text-sm font-semibold text-gray-300" htmlFor="email">Email Address</label>
                            <div className="relative flex items-center">
                                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-500">
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <rect x="2" y="4" width="20" height="16" rx="2"></rect>
                                        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
                                    </svg>
                                </div>
                                <input
                                    type="email"
                                    id="email"
                                    className="w-full pl-10 pr-4 py-3 bg-[#171920] border border-[#222632] rounded-xl text-white text-sm placeholder-gray-500 focus:outline-none focus:border-emerald-500 focus:bg-[#14171e] focus:ring-2 focus:ring-emerald-500/20 transition-all"
                                    placeholder="name@example.com"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                />
                            </div>
                        </div>

                        {/* Password Input */}
                        <div className="flex flex-col gap-2">
                            <label className="text-xs sm:text-sm font-semibold text-gray-300" htmlFor="password">Password</label>
                            <div className="relative flex items-center">
                                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-500">
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                                        <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                                    </svg>
                                </div>
                                <input
                                    type="password"
                                    id="password"
                                    className="w-full pl-10 pr-4 py-3 bg-[#171920] border border-[#222632] rounded-xl text-white text-sm placeholder-gray-500 focus:outline-none focus:border-emerald-500 focus:bg-[#14171e] focus:ring-2 focus:ring-emerald-500/20 transition-all"
                                    placeholder="••••••••"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                />
                            </div>
                        </div>

                        {/* Confirm Password Input */}
                        <div className="flex flex-col gap-2">
                            <label className="text-xs sm:text-sm font-semibold text-gray-300" htmlFor="password_confirmation">Confirm Password</label>
                            <div className="relative flex items-center">
                                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-500">
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                                        <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                                    </svg>
                                </div>
                                <input
                                    type="password"
                                    id="password_confirmation"
                                    className="w-full pl-10 pr-4 py-3 bg-[#171920] border border-[#222632] rounded-xl text-white text-sm placeholder-gray-500 focus:outline-none focus:border-emerald-500 focus:bg-[#14171e] focus:ring-2 focus:ring-emerald-500/20 transition-all"
                                    placeholder="••••••••"
                                    value={passwordConfirmation}
                                    onChange={(e) => setPasswordConfirmation(e.target.value)}
                                    required
                                />
                            </div>
                        </div>

                        {/* Terms */}
                        <label className="flex items-start gap-2.5 cursor-pointer text-gray-400 select-none text-xs sm:text-sm pt-1">
                            <input
                                type="checkbox"
                                className="w-4 h-4 mt-0.5 rounded border border-[#222632] bg-[#171920] text-emerald-500 focus:ring-emerald-500/20 focus:ring-offset-0 accent-emerald-500 cursor-pointer shrink-0"
                                checked={terms}
                                onChange={(e) => setTerms(e.target.checked)}
                                required
                            />
                            <span>
                                I agree to the <a href="#" className="text-emerald-400 hover:underline">Terms of Service</a> and <a href="#" className="text-emerald-400 hover:underline">Privacy Policy</a>.
                            </span>
                        </label>

                        {/* Submit Button */}
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full mt-2 py-3 px-4 bg-emerald-500 hover:bg-emerald-400 text-neutral-950 font-bold rounded-xl shadow-lg shadow-emerald-500/20 hover:shadow-emerald-500/35 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-150 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:translate-y-0"
                        >
                            <span>{loading ? 'Creating Account...' : 'Create Account'}</span>
                            {!loading && (
                                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                    <line x1="5" y1="12" x2="19" y2="12"></line>
                                    <polyline points="12 5 19 12 12 19"></polyline>
                                </svg>
                            )}
                        </button>
                    </form>

                    <div className="text-center text-xs sm:text-sm text-gray-400 mt-6">
                        Already have an account?{' '}
                        <a
                            href="/login"
                            onClick={(e) => { e.preventDefault(); navigate('/login'); }}
                            className="text-emerald-400 font-bold hover:underline ml-1"
                        >
                            Log In here
                        </a>
                    </div>
                </div>
            </main>

            <footer className="py-6 text-center text-xs text-gray-500 border-t border-[#222632]">
                &copy; {new Date().getFullYear()} ExpenseTracker. Keep your daily expenses organized.
            </footer>
        </div>
    )
}

export default Register

