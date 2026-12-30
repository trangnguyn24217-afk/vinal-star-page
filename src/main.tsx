import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App';
import './index.css';

declare global {
  interface Window {
    /** index.html dùng cờ này để biết JavaScript đã chạy */
    __webDaChay?: boolean;
  }
}

const container = document.getElementById('root')!;
const hasSsrContent = container.innerHTML.trim().length > 0 && !container.innerHTML.includes('<!--ssr-outlet-->');

if (hasSsrContent) {
  hydrateRoot(container, <App />);
} else {
  createRoot(container).render(<App />);
}

window.__webDaChay = true;
