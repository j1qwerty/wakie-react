for (const level of ['log', 'warn', 'error']) {
  const original = console[level].bind(console);
  console[level] = (...args) => original(`[${new Date().toISOString()}]`, ...args);
}

const app = require('./server');

console.log('');
console.log('=====================================================');
console.log('  Wakie Tracker Backend is running!');
console.log('  API Server: http://localhost:8765');
console.log('  Open the React app in your browser.');
console.log('  Press Ctrl+C to stop.');
console.log('=====================================================');
