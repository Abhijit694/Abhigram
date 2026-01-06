import React from 'react'
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar'
import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import SuggestedUsers from './SuggestedUsers'

const RightSidebar = () => {

  const {user} = useSelector(store=>store.auth)

  //getting the name initials
    const initials = user?.username
        ? user.username.slice(0,2).toUpperCase()
        : '?'

  return (
    <>
      <div className='w-[300px] my-10 px-3'>
        <div>
          <Link to={`/profile/${user?._id}`}>
            <div className='flex items-center gap-2'>
              <Avatar>
                <AvatarImage src={user?.profilePicture} className="w-full h-full object-cover" alt="Post_image"/>
                <AvatarFallback>{initials}</AvatarFallback>
              </Avatar>
              <span className='text-sm font-semibold'>{user?.username}</span>
            </div>
          </Link>
        </div>
        <SuggestedUsers />
      </div>
    </>
  )
}

export default RightSidebar