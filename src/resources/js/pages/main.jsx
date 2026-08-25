import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './app'
import '../../css/app.css'
import { Toaster } from 'react-hot-toast'

ReactDOM.createRoot(document.getElementById('main')).render(
    <React.StrictMode>
        <Toaster position='top-right'/>
        <App />
    </React.StrictMode>
)