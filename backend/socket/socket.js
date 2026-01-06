import { Server } from "socket.io"
import express from 'express'
import http from 'http'

const app = express()
const server = http.createServer(app)
const io = new Server(server, {
    cors: {
        origin: "http://localhost:5173",
        methods: ['GET', 'POST'],
        credentials: true
    },
    // Optional: Force WebSocket only on server side too
    transports: ['websocket']
})

const userSocketMap = {}    // This map stores socket id corresponding to the user id; userId->socket id

export const getReceiverSocketId = (receiverId) => userSocketMap[receiverId]

io.on('connection', (socket) => {    // This socket is nothing but a client
    const userId = socket.handshake.query.userId
    console.log(`Connection attempt - User ID: ${userId}, Socket ID: ${socket.id}`)
    
    if(userId && userId !== 'undefined') {
        userSocketMap[userId] = socket.id
        console.log(`User connected: userId = ${userId}, socketId = ${socket.id}`)
        
        // Emit to all connected clients
        io.emit('getOnlineUsers', Object.keys(userSocketMap))
    }

    socket.on('disconnect', () => {
        console.log(`User disconnected: socketId = ${socket.id}`)
        if(userId && userId !== 'undefined') {
            delete userSocketMap[userId]
            io.emit('getOnlineUsers', Object.keys(userSocketMap))
        }
    })

    // Handle connection errors
    socket.on('connect_error', (error) => {
        console.log('Connection error:', error)
    })
})

export { app, server, io }