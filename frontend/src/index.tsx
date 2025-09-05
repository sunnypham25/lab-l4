// src/index.tsx
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App' // Adjust the path if App is in a different location

// Optional: Import global styles if needed
// import './styles.css';

// Ensure the root element exists in index.html
const rootElement = document.getElementById('root')

if (rootElement) {
  const root = ReactDOM.createRoot(rootElement)
  root.render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  )
} else {
  console.error("Failed to find the root element 'root' in index.html")
}