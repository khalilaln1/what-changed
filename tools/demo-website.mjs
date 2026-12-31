// A tiny website to break on purpose. Start it, then press Ctrl+C to cause the outage.
import http from 'node:http'

const PORT = 8080

http.createServer((request, response) => {
    response.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' })
    response.end('<h1>Atlas Travel</h1><p>Book your next trip. The website works.</p>')
}).listen(PORT, '127.0.0.1', () => {
    console.log('The demo website is up: http://localhost:' + PORT)
    console.log('Press Ctrl+C to break it.')
})
