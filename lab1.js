// Importing http & fs
const http = require('http');
const fs = require('fs');

// Creating server using 'http' module and callback arrow function
const server = http.createServer((req, res) => {
    console.log(req.url);
    console.log(req.method);

    /*
        > Directing user to default/home page if 'url' is the same data type and value as '/'
          then execute block of code in the 'if' statement
        > Reads an 'html' file using 'fs' and callback arrow function
            > 'if' statement:
                > error: if error is found, returns '404' error data to the server
                > else: returns data of 'index.html' to the server
    */
    if (req.url === '/') {
        fs.readFile('./index.html', 'utf8', (err, data) => {
            if (err) {
                console.log('Error: 404 Found');

                res.statusCode = 404;
                res.end('Error: 404 Found');
            } else {
                console.log(data);
        
                res.setHeader('Context-Type', 'type/html');
                res.end(data);
            }
        });
    // about html
    } else if (req.url === '/about') {
        fs.readFile('./about.html', 'utf8', (err, data) => {
            if (err) {
                console.log('Error: 404 Found');

                res.statusCode = 404;
                res.end('Error: 404 Found');
            } else {
                console.log(data)

                res.setHeader('Context-Type', 'type/html');
                res.end(data);
            }
        });
    // contact html
    } else if (req.url === '/contact') {
        fs.readFile('./contact.html', 'utf8', (err, data) => {
            if (err) {
                console.log('Error: 404 Found');

                res.statusCode = 404;
                res.end('Error: 404 Found');
            } else {
                console.log(data)

                res.setHeader('Context-Type', 'type/html');
                res.end(data);
            }
        });
    }
});

// Sets up and run a web service '3000' and server in local host 
server.listen(3000, () => console.log('Server is running.'));