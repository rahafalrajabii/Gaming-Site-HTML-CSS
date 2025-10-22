const http = require('http');
const fs = require('fs');
const path = require('path');
const port = 8080;
const root = path.resolve(__dirname);

const server = http.createServer((req, res) => {
  let reqPath = decodeURIComponent(req.url.split('?')[0]);
  if (reqPath === '/') reqPath = '/test.html';
  const filePath = path.join(root, reqPath);
  fs.stat(filePath, (err, stats) => {
    if (err || !stats.isFile()) {
      res.statusCode = 404;
      res.setHeader('Content-Type', 'text/plain');
      res.end('Not Found');
      return;
    }
    const stream = fs.createReadStream(filePath);
    const ext = path.extname(filePath).toLowerCase();
    const mime = {
      '.html': 'text/html', '.css': 'text/css', '.js': 'application/javascript', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg'
    }[ext] || 'application/octet-stream';
    res.setHeader('Content-Type', mime);
    stream.pipe(res);
  });
});

server.listen(port, () => console.log(`Server listening on http://localhost:${port}/`));
