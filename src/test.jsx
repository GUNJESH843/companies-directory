// Test file - Simple version to verify React is working
import React from 'react'
import { createRoot } from 'react-dom/client'

function TestApp() {
  return (
    <div style={{ padding: '20px', background: 'white', minHeight: '100vh' }}>
      <h1 style={{ color: 'black' }}>✅ React is Working!</h1>
      <p>If you see this, React is rendering correctly.</p>
    </div>
  )
}

createRoot(document.getElementById('root')).render(<TestApp />)
