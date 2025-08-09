// import { createServer } from 'node:http'

// const server = createServer((request, response) => {
//   response.write('hello world!')
  
//   return response.end()
// })

// server.listen(3333)

import { fastify } from 'fastify'

const server = fastify()

server.post('/videos', () => {
  return 'Hello World'
})

server.get('/videos', () => {
  
})

server.get('/hello', () => {
  return 'Amo meu momozi'
})

server.listen({
  port: 3333,
})