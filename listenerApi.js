const createServer
      = require("http").createServer;

const server = createServer( (req, res) => {

    console.log( {...req} );

    res.writeHead(200, {'Content-Type': 'text/plain'});
    res.end('response-text');
});

server.listen(9000);