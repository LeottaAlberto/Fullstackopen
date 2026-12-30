import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'

// Punto di ingresso dell'app React: aggancia <App /> all'elemento DOM #root (in index.html).
// <StrictMode> attiva controlli extra solo in sviluppo (es. individua side-effect impuri).
// Nota: chiamare root.render(<App />) manualmente con setInterval funzionerebbe ma forzerebbe
// noi a gestire i refresh; in React si usa invece useState per delegare il re-render al framework.
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
