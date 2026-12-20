import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import { AuthProvider } from './AuthContext.jsx'
import { FavoritProvider } from './FavoritContext.jsx'
import { KeranjangProvider } from './KeranjangContext.jsx'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <FavoritProvider>
          <KeranjangProvider>
            <App />
          </KeranjangProvider>
        </FavoritProvider>
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>,
)