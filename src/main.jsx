import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import MoneyContext from './context/MoneyContext.jsx'

createRoot(document.getElementById('root')).render(
   <StrictMode>
    <MoneyContext>
      <App />
    </MoneyContext>
  </StrictMode>,
)
