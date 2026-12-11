const http = require('http');

const server = http.createServer((req, res) => {
    console.log(req.url, req.headers, req.method);
    //process.exit()
    res.setHeader('content-type', 'text/html');
    res.write('<html>');
    res.write('<head><tilte>My First Page </head><title>');
    res.write('<body><h1>Hello to my node js page </h1><body>');
    res.write('</html>')
    res.end();
});

server.listen(3000);