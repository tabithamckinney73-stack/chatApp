import express from "express"
import { createServer } from "node:http"
import { Server } from "socket.io"

// Express App
export const app = express()

// Node server using Express
export const server = createServer(app)

// Socket Server
export const io = new Server(server, {
  cors: {
    origin: `http://localhost:${process.env.CLIENT_PORT}`,
    methods: [ "GET", "POST" ]
  }
})