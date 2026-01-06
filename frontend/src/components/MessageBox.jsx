import React from 'react'
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar'
import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'
import useGetAllMessages from '@/hooks/useGetAllMessages'
import useGetRealTimeMsg from '@/hooks/useGetRealTimeMsg'

const MessageBox = ({selectedUser}) => {

    useGetRealTimeMsg()
    useGetAllMessages()
    const {messages} = useSelector(store => store.chat)

  return (
    <div className='overflow-y-auto flex-1 p-4'>
        <div className='flex justify-center'>
            <div className='flex flex-col items-center'>
                <Avatar className='w-22 h-22'>
                    <AvatarImage
                        src={selectedUser?.profilePicture || null}
                        className='h-full w-full object-cover'
                    />
                    <AvatarFallback>
                        {
                            selectedUser?.username ? selectedUser.username.slice(0,2).toUpperCase() : "?"
                        }
                    </AvatarFallback>
                </Avatar>
                <span className='text-xl'>{selectedUser?.username}</span>
                <Link
                    to={`/profile/${selectedUser?._id}`}
                    className='text-blue-400 text-xs'
                >View profile</Link>
            </div>
        </div>
        <div className='flex flex-col gap-3 p-5'>
            {
                messages && messages.map((msg) => {
                    return(
                        <div
                            key={msg?._id}   // msg is a object
                            className={`flex ${selectedUser?._id === msg.senderId ? 'justify-start' : 'justify-end' }`}
                        >
                            <div
                                className={`max-w-[60%] p-3 rounded-t-lg ${msg.senderId === selectedUser?._id ? 'bg-blue-500 text-white rounded-br-lg' : 'bg-blue-500 text-white rounded-bl-lg'}`}
                            >{msg.message}</div>
                        </div>
                    )
                })
            }
        </div>
    </div>
  )
}

export default MessageBox