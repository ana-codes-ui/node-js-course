import http from 'node:http';
import fs from 'node:fs';

const app = http.createServer((req, res) => {
  const { method } = req;

  const url = new URL(req.url, `http://${req.headers.host}`);
  const path = url.pathname;
  const searchParams = url.searchParams;

  if (method === 'GET') {
    let result = 0;

    const operation = searchParams.get('operation');
    const filename = searchParams.get('filename');
    const text = searchParams.get('text');
    const a = searchParams.get('a');
    const b = searchParams.get('b');

    switch (path) {
      case '/calc':
        if (operation !== 'add' && operation !== 'sub' && operation !== 'mul' && operation !== 'div') {
          res.writeHead(400, { 'Content-Type': 'text/html' });
          res.end('Operation unknown');
          return;
        }

        if (
          a === null || b === null ||
          a.trim() === '' || b.trim() === '' ||
          Number.isNaN(Number(a)) || Number.isNaN(Number(b))
        ) {
          res.writeHead(400, { 'Content-Type': 'text/html' });
          res.end('Invalid arguments');
          return;
        }

        if (operation === 'add') {
          result = Number(a) + Number(b);
        } else if (operation === 'sub') {
          result = Number(a) - Number(b);
        } else if (operation === 'mul') {
          result = Number(a) * Number(b);
        } else if (operation === 'div') {
          if (Number(b) === 0) {
            res.writeHead(400, { 'Content-Type': 'text/html' });
            res.end("Division by zero");
            return;
          }
          result = Number(a) / Number(b);
        }

        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.end(result.toString());
        return;
      case '/fs':
        if (operation !== 'create' && operation !== 'read') {
          res.writeHead(400, { 'Content-Type': 'text/html' });
          res.end('Operation unknown');
          return;
        }

        if (!filename) {
          res.writeHead(400, { 'Content-Type': 'text/html' });
          res.end("Invalid arguments");
          return;
        }

        const doesFileExist = fs.existsSync(filename);

        if (operation === 'create') {
          if (text === null) {
            res.writeHead(400, { 'Content-Type': 'text/html' });
            res.end("Invalid arguments");
            return;
          }
      
          if(doesFileExist) {
            fs.writeFile(filename, text, (err) => {
              if (err) {
                res.writeHead(500, { 'Content-Type': 'text/html' });
                res.end('Write failed');
                return;
              }

              res.writeHead(200, { 'Content-Type': 'text/html' });
              res.end(`${filename} was updated`);
            });

            return;
          }

          fs.writeFile(filename, text, (err) => {
            if (err) {
              res.writeHead(500, { 'Content-Type': 'text/html' });
              res.end('Write failed');
              return;
            }

            res.writeHead(201, { 'Content-Type': 'text/html' });
            res.end(`${filename || 'empty'} was created`);
          });

          return;
        } else if (operation === 'read') {
          if(!doesFileExist) {
            res.writeHead(404, { 'Content-Type': 'text/html' });
            res.end(`File not found`);
            return;
          }

          fs.readFile(filename, 'utf8', (err, data) => {
            if (err) {
              res.writeHead(500, { 'Content-Type': 'text/html' });
              res.end('Read failed');
              return;
            }

            res.writeHead(200, { 'Content-Type': 'text/html' });
            res.end(data);
          });

          return;
        }

        return;
      default: 
        res.writeHead(404, { 'Content-Type': 'text/html' });
        res.end("Not found");
        return;
    }
  } else {
    res.writeHead(405, { 'Content-Type': 'text/html' });
    res.end("Method not allowed");
  }
})

export default app;