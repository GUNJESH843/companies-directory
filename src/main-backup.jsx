import React from 'react'
import { createRoot } from 'react-dom/client'

// Minimal test - just HTML, no fancy components
function SimpleTest() {
  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px'
    }}>
      <div style={{
        background: 'white',
        padding: '40px',
        borderRadius: '20px',
        textAlign: 'center',
        maxWidth: '600px'
      }}>
        <h1 style={{ color: '#6366f1', marginBottom: '20px' }}>
          ✅ React is Working!
        </h1>
        <p style={{ color: '#64748b', fontSize: '18px' }}>
          If you can see this message, React is rendering correctly.
        </p>
        <p style={{ color: '#64748b', marginTop: '10px' }}>
          The full app with Material UI will load next.
        </p>
      </div>
    </div>
  )
}

createRoot(document.getElementById('root')).render(<SimpleTest />)
