const http = require('http');
const fs = require('fs');
const path = require('path');
const os = require('os');

const server = http.createServer((req, res) => {
  let filePath = '.' + req.url;
  
  // Default to index.html
  if (filePath === './') {
    filePath = './index.html';
  }
  
  // Get file extension
  const extname = String(path.extname(filePath)).toLowerCase();
  const mimeTypes = {
    '.html': 'text/html',
    '.js': 'text/javascript',
    '.css': 'text/css',
    '.json': 'application/json',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.gif': 'image/gif',
    '.svg': 'image/svg+xml',
    '.ico': 'image/x-icon',
    '.wav': 'audio/wav',
    '.mp4': 'video/mp4',
    '.woff': 'application/font-woff',
    '.ttf': 'application/font-ttf',
    '.eot': 'application/vnd.ms-fontobject',
    '.otf': 'application/font-otf',
    '.wasm': 'application/wasm'
  };

  const contentType = mimeTypes[extname] || 'application/octet-stream';

  fs.readFile(filePath, (error, content) => {
    if (error) {
      if (error.code === 'ENOENT') {
        // File not found
        res.writeHead(404, { 'Content-Type': 'text/html' });
        res.end('404 - File Not Found', 'utf-8');
      } else {
        // Server error
        res.writeHead(500);
        res.end(`Server Error: ${error.code}`);
      }
    } else {
      // Success
      res.writeHead(200, { 'Content-Type': contentType });
      res.end(content);
    }
  });
});

// Try multiple ports
const ports = [3000, 3001, 8080, 8000];
let currentPortIndex = 0;

function startServer(port) {
  server.listen(port, '0.0.0.0', () => {
    console.log(`=====================================`);
    console.log(`Server successfully started!`);
    console.log(`Local Access: http://localhost:${port}/`);
    console.log(`Local Access: http://127.0.0.1:${port}/`);
    
    // Get local IP address
    const interfaces = os.networkInterfaces();
    let localIP = null;
    for (const name of Object.keys(interfaces)) {
      for (const interface of interfaces[name]) {
        if (interface.family === 'IPv4' && !interface.internal) {
          localIP = interface.address;
          console.log(`Network Access: http://${localIP}:${port}/`);
          break;
        }
      }
      if (localIP) break;
    }
    
    console.log(`=====================================`);
    console.log(`Press Ctrl+C to stop the server`);
  }).on('error', (err) => {
    if (err.code === 'EADDRINUSE') {
      console.log(`Port ${port} is already in use, trying next port...`);
      currentPortIndex++;
      if (currentPortIndex < ports.length) {
        startServer(ports[currentPortIndex]);
      } else {
        console.log('No available ports found. Please free up ports 3000, 3001, 8080, or 8000');
      }
    } else {
      console.log('Server error:', err);
    }
  });
}

// Start with first port
startServer(ports[0]);