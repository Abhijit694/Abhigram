import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar'
import { MessageCircleCode } from 'lucide-react'
import MessageBox from './MessageBox'
import { setMessages, setSelectedUser } from '@/redux/chatSlice'
import { Link } from 'react-router-dom'
import axios from 'axios'

const ChatPage = () => {
    
    const [messageText,setMessageText] = useState("")
    const { user,suggestedUsers } = useSelector(store => store.auth)
    const { selectedUser,onlineUsers } = useSelector(store => store.chat)
    const { messages = [] } = useSelector(store => store.chat)  // default to empty array
    const dispatch = useDispatch()
    const isOnline = onlineUsers.includes(selectedUser?._id)  // this isOnline is mainly used inside the conversation

    const msgInputHandler = (e) => {
        const inputText = e.target.value
        if(inputText.trim()){
            setMessageText(inputText)
        }else{
            setMessageText("")
        }
    }

    const sendMessageHandler = async (receiverId) => {
        try {
            const res = await axios.post(`http://localhost:8000/api/v1/message/send/${receiverId}`,{messageText},
            {
                headers:{
                    'Content-Type': 'application/json'
                },
                withCredentials:true
            })
            if(res.data.success){
                dispatch(setMessages([...messages,res.data.newMessage]))
                setMessageText("")
            }
        } catch (error) {
            console.log(error)
        }
    }

    // We have to clean up when user leave the ChatPage because we have to setup the selectedUser to null
    useEffect(() => {
        return () => {
            dispatch(setSelectedUser(null))
        }
    },[])

  return (
    <div className='flex ml-[16%] h-screen ' >
        <section className='w-[300px] border-l-1 border-r-1 border-gray-200'>
            <h1 className='font-bold my-3 px-3 text-2xl' >{user?.username}</h1>
            <hr className='mb-4 border-gray-300' />
            <div className='overflow-y-auto h-[80vh]' >
                {
                    suggestedUsers.map((suggestedUser) => {
                        const isOnline = onlineUsers.includes(suggestedUser?._id)
                        return(
                            <div
                                key={suggestedUser?._id}
                                className={`flex gap-3 items-center p-3 hover:bg-gray-100 rounded-sm cursor-pointer ${selectedUser === suggestedUser ? 'bg-gray-100' : ''}`}
                                onClick={() => dispatch(setSelectedUser(suggestedUser))}
                            >
                                <Avatar className='w-14 h-14'>
                                    <AvatarImage src={suggestedUser?.profilePicture || null}
                                    className='h-full w-full object-cover' />
                                    <AvatarFallback>
                                        {
                                            suggestedUser?.username ? (
                                                suggestedUser.username.slice(0,2).toUpperCase()
                                            ) : (
                                                '?'
                                            )
                                        }
                                    </AvatarFallback>
                                </Avatar>
                                <div className='flex flex-col'>
                                    <span className='font-medium'>{suggestedUser?.username}</span>
                                    <span
                                        className={`text-xs font-semibold ${isOnline ? 'text-green-600' : 'text-red-600'} `}
                                    >
                                        {
                                            isOnline ? 'Active now' : 'offline'
                                        }
                                    </span>
                                </div>
                            </div>
                        )
                    })
                }
            </div>
        </section>
        {
        
            selectedUser ? (
                <section className='flex flex-1 border-l border-l-gray-300 flex-col h-full'>
                    <div className='flex gap-3 items-center px-3 py-3 border-b border-gray-300 sticky top-0 bg-white z-10'>
                        <Link to={`/profile/${selectedUser?._id}`} >     
                            <Avatar className='w-12 h-12'>
                                <AvatarImage src={selectedUser?.profilePicture || null}
                                alt='profile_picture'
                                className='h-full w-full object-cover' />
                                <AvatarFallback>
                                    {
                                        selectedUser?.username ? selectedUser.username.slice(0,2).toUpperCase() : '?'
                                    }
                                </AvatarFallback>
                            </Avatar>
                        </Link>
                        <Link to={`/profile/${selectedUser?._id}`} >
                            <div className='flex flex-col'>
                                    <span className='font-medium'>{selectedUser?.username}</span>
                                    <span
                                        className={`text-xs font-semibold ${isOnline ? 'text-green-600' : 'text-red-600'} `}
                                    >
                                    {
                                        isOnline ? 'Active now' : 'offline'
                                    }
                                </span>
                            </div>
                        </Link>
                    </div>
                    <MessageBox selectedUser={selectedUser}/>
                    <div className='flex items-center p-4 border-t border-t-gray-300'>
                        <input
                            type='text'
                            value={messageText}
                            onChange={(e) => msgInputHandler(e)}
                            className='flex flex-1 py-1 px-3 text-[16px] mr-2 outline-none border-1 border-black rounded-xl'
                            placeholder='Message....'
                        />
                        {
                            messageText && (
                                <button
                                    className='cursor-pointer text-blue-600'
                                    onClick={() => sendMessageHandler(selectedUser?._id)}
                                >Send</button>
                            )
                        }
                    </div>
                </section>
            ) : (
                <div className='flex flex-col items-center justify-center mx-auto'>
                    <MessageCircleCode className='w-20 h-20 my-4 ' />
                    <span className='font-medium text-lg'>Your messages</span>
                    <span>Send a message to start a chat</span>
                </div>
            )
        }
    </div>
  )
}

export default ChatPage