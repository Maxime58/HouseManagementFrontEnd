// Polyfills for libraries expecting Node globals
// SockJS expects a global object in browser environment
(window as any).global = window;
