import { setOnlineUsers } from "@/redux/chatSlice";
import { setLikeNotification } from "@/redux/notificationSlice";
import { createContext, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { io } from "socket.io-client";

export const SocketContext = createContext(null)

export const SocketProvider = ({children}) => {
    const {user} = useSelector(store => store.auth)
    const dispatch = useDispatch()
    const [socket,setSocket] = useState(null)

    useEffect(() => {
        if(user){
            console.log('🔄 Attempting WebSocket connection for user:', user._id)
            
            const socketio = io("http://localhost:8000",{
                query:{ userId:user?._id},
                transports: ['websocket']
            })

            // Connection event handlers
            socketio.on('connect', () => {
                console.log('✅ WebSocket connected successfully:', socketio.id)
            })

            socketio.on('connect_error', (error) => {
                console.error('❌ WebSocket connection error:', error)
            })

            socketio.on('disconnect', (reason) => {
                console.log('🔌 WebSocket disconnected:', reason)
            })

            setSocket(socketio)

            // your custom events
            socketio.on("getOnlineUsers",(onlineUsers) => {
                console.log('👥 Online users updated:', onlineUsers)
                dispatch(setOnlineUsers(onlineUsers))
            })

            socketio.on('notification', (notification) => {
                dispatch(setLikeNotification(notification))
            })

            return () => {
                console.log('🧹 Cleaning up WebSocket connection')
                socketio.close()
                setSocket(null)
            }
        }else{
            if(socket){
                console.log('👤 User logged out - closing socket')
                socket.close()
                setSocket(null)
            }
        }
    },[user])

    return (
        <SocketContext.Provider value={socket} >
            {children}
        </SocketContext.Provider>
    )
}

export default SocketProvider