import { useState } from 'react'

function ForgetPassword({ navigate }) {
    const [email, setEmail] = useState('')
    const [submitted, setSubmitted] = useState(false)

    const handleSubmit = (e) => {
        e.preventDefault()
        setSubmitted(true)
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

            {/* Main Reset Form Section */}
            <main className="flex-1 flex items-center justify-center px-4 py-10">
                <div className="w-full max-w-md bg-[#101217] border border-[#222632] rounded-2xl p-8 sm:p-10 shadow-2xl shadow-black/80 relative">
                    <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-center justify-center mx-auto mb-5 shadow-lg shadow-emerald-500/10">
                        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                            <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                        </svg>
                    </div>

                    <div className="text-center mb-8">
                        <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mb-2">Reset Password</h1>
                        <p className="text-sm text-gray-400">Enter your registered email address and we'll send you instructions to reset your password.</p>
                    </div>

                    {submitted ? (
                        <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-xl p-5 text-center text-emerald-400 text-sm">
                            <p className="font-bold mb-1 text-white">Reset link sent!</p>
                            <p className="text-gray-400">If an account exists for <strong className="text-emerald-400">{email}</strong>, you will receive password reset instructions shortly.</p>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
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
                                        autoFocus
                                    />
                                </div>
                            </div>

                            {/* Submit Button */}
                            <button
                                type="submit"
                                className="w-full mt-2 py-3 px-4 bg-emerald-500 hover:bg-emerald-400 text-neutral-950 font-bold rounded-xl shadow-lg shadow-emerald-500/20 hover:shadow-emerald-500/35 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-150 flex items-center justify-center gap-2 cursor-pointer"
                            >
                                <span>Send Reset Link</span>
                                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                    <line x1="22" y1="2" x2="11" y2="13"></line>
                                    <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
                                </svg>
                            </button>
                        </form>
                    )}

                    <div className="text-center text-xs sm:text-sm text-gray-400 mt-7">
                        Remember your password?{' '}
                        <a
                            href="/login"
                            onClick={(e) => { e.preventDefault(); navigate('/login'); }}
                            className="text-emerald-400 font-bold hover:underline ml-1"
                        >
                            Back to Log In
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

export default ForgetPassword

