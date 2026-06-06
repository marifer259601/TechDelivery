const http = require('http');

const server = http.createServer((req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Estado de pedido: EN CAMINO 🚗');
});

server.listen(3000, () => {
    console.log('Servidor activo en puerto 3000');
});