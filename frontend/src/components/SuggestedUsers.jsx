import React from 'react'
import { useSelector } from 'react-redux'
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar'
import { Link } from 'react-router-dom'

const SuggestedUsers = () => {

    const {suggestedUsers} = useSelector(store => store.auth)

  return (
    <div className='my-2'>
        <div className='flex items-center justify-between'>
            <span className='font-semibold text-gray-600 text-sm'>Suggested for you</span>
            <span className='cursor-pointer text-sm'>See All</span>
        </div>
        {
            suggestedUsers.map((user) => {
                return (
                    <div key={user._id}>
                        <div className='my-2 flex items-center justify-between'>
                            <Link to={`/profile/${user?._id}`}>
                                <div className='flex items-center gap-2'>
                                    <Avatar>
                                        <AvatarImage src={user?.profilePicture || null} className="w-full h-full object-cover" alt="Post_image"/>
                                        <AvatarFallback>
                                            {
                                                user?.username ? user.username.slice(0,2).toUpperCase() : '?'
                                            }
                                        </AvatarFallback>
                                    </Avatar>
                                    <span className='text-sm font-semibold'>{user?.username}</span>
                                </div>
                            </Link>
                            <span className='text-blue-400 font-bold text-xs cursor-pointer hover:text-blue-500'>Follow</span>
                        </div>
                    </div>
                )
            })
        }
    </div>
  )
}

export default SuggestedUsers