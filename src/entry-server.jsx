import { renderToString } from 'react-dom/server'
import App from './App.jsx'

// Used only at build time: turns the React app into plain HTML
export function render() {
  return renderToString(<App prerender />)
}
