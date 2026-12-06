import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './styles.css'
class ErrorBoundary extends React.Component {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  render() { return this.state.failed ? <main className="error-page"><h1>Let’s reconnect.</h1><p>The demo couldn’t load. Reload to restart the experience.</p><button onClick={() => window.location.reload()}>Try again</button></main> : this.props.children }
}
createRoot(document.getElementById('root')).render(<React.StrictMode><ErrorBoundary><App/></ErrorBoundary></React.StrictMode>)
