import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

// Safety polyfill to handle environments where window.fetch is a getter-only property
try {
  if (typeof window !== 'undefined' && window.fetch) {
    const originalFetch = window.fetch.bind(window);
    let activeFetch = originalFetch;
    try {
      Object.defineProperty(window, 'fetch', {
        get() {
          return activeFetch;
        },
        set(newFetch) {
          activeFetch = typeof newFetch === 'function' ? newFetch : originalFetch;
        },
        configurable: true,
        enumerable: true,
      });
    } catch (_err) {
      // ignore if window.fetch cannot be redefined
    }
  }
} catch (_err) {
  // ignore
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

