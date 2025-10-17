const http = require('http');

const server = http.createServer((req, res) => {
    if (req.url === '/') {
        res.writeHead(200, { 'Content-Type': 'text/plain' });
        res.end('russki ne rabotat esli chto eto glav stranitsa');
    } else if (req.url === '/about') {
        res.writeHead(200, { 'Content-Type': 'text/plain' });
        res.end('o nas');
    } else {
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        res.end('stranitsa ne naidena');
    }
});

server.listen(3000, () => {
    console.log('Сервер запущен на http://localhost:3000');
});