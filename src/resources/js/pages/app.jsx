import { useState, useEffect } from 'react'
import Home from './Home'
import Login from './auth/Login'
import Register from './auth/Register'
import ForgetPassword from './auth/ForgetPassword'

function App() {
    const [path, setPath] = useState(window.location.pathname)

    useEffect(() => {
        const onLocationChange = () => {
            setPath(window.location.pathname)
        }

        window.addEventListener('popstate', onLocationChange)
        return () => window.removeEventListener('popstate', onLocationChange)
    }, [])

        const navigate = (to) => {
            window.history.pushState({}, '', to)
            setPath(to)
            window.scrollTo(0, 0)
        }
    // Route matching
    if (path === '/login') {
        return <Login navigate={navigate} />
    }

    if (path === '/register') {
        return <Register navigate={navigate} />
    }

    if (path === '/forget-password' || path === '/forgot-password') {
        return <ForgetPassword navigate={navigate} />
    }

    // Default to Home
    return <Home navigate={navigate} />
}

export default App