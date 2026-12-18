const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const types = {
  'index.html': 'text/html; charset=utf-8',
  'style.css': 'text/css; charset=utf-8',
  'script.js': 'text/javascript; charset=utf-8',
  'favicon.svg': 'image/svg+xml',
  'og-preview.png': 'image/png',
  'robots.txt': 'text/plain; charset=utf-8',
  'sitemap.xml': 'application/xml; charset=utf-8'
};

http.createServer((request, response) => {
  const pathname = new URL(request.url, 'http://localhost').pathname;
  const file = pathname === '/' ? 'index.html' : pathname.slice(1);
  if (!Object.hasOwn(types, file)) {
    response.writeHead(404);
    response.end('Not found');
    return;
  }
  fs.readFile(path.join(root, file), (error, content) => {
    if (error) {
      response.writeHead(500);
      response.end('Unable to read file');
      return;
    }
    response.writeHead(200, { 'Content-Type': types[file] });
    response.end(content);
  });
}).listen(8765, '127.0.0.1', () => {
  console.log('Portfolio preview at http://127.0.0.1:8765/');
});
