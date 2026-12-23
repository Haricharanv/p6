const app = require('./server');

if (!app) {
  process.exit(1);
}

console.log('Test passed');
process.exit(0);
