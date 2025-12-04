import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.jsx'

// Get the root element and handle case where it might not exist
const rootElement = document.getElementById('root')

if (!rootElement) {
  throw new Error('Root element not found. Make sure there is an element with id="root" in your HTML.')
}

// Create and render the React application
const root = createRoot(rootElement)

root.render(
  
    <BrowserRouter>
      <App />
    </BrowserRouter>
  
)
