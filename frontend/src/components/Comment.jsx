import React from 'react'
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar'
import { Link } from 'react-router-dom';

const Comment = ({comment}) => {

    // Calculate initials (e.g., first two letters of username, capitalized)
    const initials = comment?.author?.username ? comment.author.username.slice(0, 2).toUpperCase() : '?';


  return (
    <div className='my-2 '>
        <Link to={`/profile/${comment?.author?._id}`} >
          <span className='flex gap-1 items-center' >
              <Avatar>
                  <AvatarImage className="w-full h-full object-cover" src={comment?.author?.profilePicture} />
                  <AvatarFallback>{initials}</AvatarFallback>
              </Avatar>
              <span className='font-bold text-sm' >{comment?.author?.username}</span>
          </span>
        </Link>
        <span className='font-normal pl-1'>{comment?.text}</span>
    </div>
  )
}

export default Comment