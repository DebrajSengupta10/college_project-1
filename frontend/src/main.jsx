import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'


// Suppress the common DevTools warning
const originalConsoleError = console.error;
console.error = (...args) => {
  if (typeof args[0] === 'string' && 
      args[0].includes('A listener indicated an asynchronous response')) {
    return; // ignore this specific warning
  }
  originalConsoleError.apply(console, args);
};
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
