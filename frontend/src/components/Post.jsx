import React, { useState } from 'react'
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar'
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from './ui/dialog'
import { MoreHorizontal } from 'lucide-react'
import { Button } from './ui/button'
import { FaRegHeart,FaHeart,FaBookmark,FaRegBookmark } from "react-icons/fa";
import { FiMessageCircle,FiSend } from "react-icons/fi";
import CommentDialog from './CommentDialog'
import { useDispatch, useSelector } from 'react-redux'
import axios from 'axios'
import { setPosts, setSelectedPost } from '@/redux/postSlice'
import { toast } from 'sonner'
import { VisuallyHidden } from '@radix-ui/react-visually-hidden'
import AuthorBadge from './AuthorBadge'
import { Link } from 'react-router-dom'



const Post = ({post}) => {
    const [text, setText] = useState("")
    const [open,setOpen] = useState(false)
    const {user} = useSelector(store => store.auth)
    const {posts} = useSelector(store => store.post)
    const [liked,setLiked] = useState(post.likes.includes(user?._id) || false)
    const [bookmarked,setBookmarked] = useState(user?.bookmarks?.includes(post?._id) || false)
    const [postLikeCount,setPostLikeCount] = useState(post.likes.length)
    const [comment,setComment] = useState(post?.comments)
    const dispatch = useDispatch()

    //getting the name initials
    const initials = post?.author?.username ? (
        post.author.username.slice(0,2).toUpperCase()
    ) : '?'


    const changeEventHandler = (e) => {
        const inputText = e.target.value
        if(inputText.trim()){
            setText(inputText)
        }else{
            setText("")
        }
    }

    const commentHandler = async () => {
        try {
            const res = await axios.post(`http://localhost:8000/api/v1/post/${post?._id}/comment`,
                {text},
                {
                    headers: {
                    'Content-Type': 'application/json'
                    },
                    withCredentials:true
                }
            )
            // console.log(res.data)
            if(res.data.success){
                const updatedCommentData = [...comment,res.data.comment]
                setComment(updatedCommentData)

                const updatedPostData = posts.map(p => (
                    p._id === post._id ? {
                        ...p,
                        comments: updatedCommentData
                    } : p
                ))
                dispatch(setPosts(updatedPostData))
                toast.success(res.data.message)
                setText("")
            }
        } catch (error) {
            console.log(error)
        }
    }

    const likeOrDislikeHandler = async () => {
        try {
            const action = liked ? 'dislike' : 'like'
            const res = await axios.get(`http://localhost:8000/api/v1/post/${post._id}/${action}`,
                {withCredentials:true}
            )
            if(res.data.success){
                const updatedLikes = liked ? postLikeCount - 1 : postLikeCount + 1  
                setPostLikeCount(updatedLikes)
                const newLikedStatus = !liked; // Calculate the new status once
                setLiked(newLikedStatus); // Update local state

                // Use the calculated new status (newLikedStatus) in your Redux update
                const updatedPostData = posts.map((p) => (
                    p._id === post._id ? {
                        ...p,
                        // Use the newLikedStatus for accurate Redux update
                        likes: newLikedStatus ? [...p.likes, user._id] : p.likes.filter(id => id !== user._id)
                    } : p
                ));
                dispatch(setPosts(updatedPostData));
                toast.success(res.data.message)
            }
        } catch (error) {
            console.log(error)
        }
    }

    const deletePostHandler = async () => {
        try {
            const res = await axios.delete(`http://localhost:8000/api/v1/post/delete/${post?._id}`,
                {withCredentials:true}
            )
            if(res.data.success){
                const updatedPostData = posts.filter((postItem) => postItem?._id !== post?._id)
                dispatch(setPosts(updatedPostData))
                toast.success(res.data.message)
            }
        } catch (error) {
            console.log(error)
            toast.error(error.response.message)
        }
    }

    const bookmarkHandler = async () => {
        try {
            const res = await axios.get(`http://localhost:8000/api/v1/post/${post?._id}/bookmark`,
                {
                    withCredentials:true
            })
            if(res.data.success){
                toast.success(res.data.message)
                setBookmarked(res.data.type === 'Saved')
            }
        } catch (error) {
            console.log(error)
            toast.error(error.response.data.message)
        }
    }

    
  return (
    <div className='my-8 w-full max-w-lg mx-auto'>
        <div className='flex items-center justify-between'>
            <Link to={`/profile/${post?.author?._id}`} > 
                <div className='flex items-center gap-2'>
                    <Avatar>
                        <AvatarImage src={post.author?.profilePicture} className="w-full h-full object-cover" alt="Post_image"/>
                        <AvatarFallback>{initials}</AvatarFallback>
                    </Avatar>
                    <h1>{post.author?.username}</h1>
                    {
                        user && user._id === post.author?._id && <AuthorBadge />
                    }
                </div>
            </Link>
            <Dialog>
                <DialogTrigger asChild>
                    <MoreHorizontal className='cursor-pointer'/>
                </DialogTrigger>
                <DialogContent className="flex flex-col items-center justify-center text-sm text-center w-[400px] min-h-[250px]" >
                    <VisuallyHidden asChild>
                        <DialogTitle>Comments Section</DialogTitle>
                    </VisuallyHidden>
                    <VisuallyHidden asChild>
                        <DialogDescription>
                            This dialog displays the comments for a post.
                        </DialogDescription>
                    </VisuallyHidden>
                    {
                        user && user._id !== post?.author._id && <Button className='cursor-pointer w-fit text-[#ed4956] bg-white font-bold hover:bg-gray-200' >Not instreated</Button>
                    }
                    {
                        user && user._id !== post?.author._id && <Button className='cursor-pointer w-fit text-[#ed4956] bg-white font-bold hover:bg-gray-200' >Unfollow</Button>
                    }
                    {
                        user && user._id === post?.author._id && <Button className='cursor-pointer w-fit text-[#ed4956] bg-white font-bold hover:bg-gray-200' onClick={deletePostHandler} >Delete</Button>
                    }
                </DialogContent>
            </Dialog>
        </div>
        <img src={post.image} alt="post_img" 
        className='rounded-sm my-2 w-full'
        />
        
        <div className='flex items-center justify-between my-2'>
            <div className='flex items-center gap-3'>
                {
                    liked ? <FaHeart onClick={likeOrDislikeHandler} className='text-[22px] cursor-pointer text-red-600'/> : <FaRegHeart onClick={likeOrDislikeHandler} className='text-[22px] cursor-pointer hover:text-gray-600'/>
                }
                
                <FiMessageCircle onClick={() => {
                    dispatch(setSelectedPost(post))
                    setOpen(true)
                }} size='22px' className='cursor-pointer hover:text-gray-600'/>
                <FiSend size='22px' className='cursor-pointer hover:text-gray-600'/>
            </div>
            {
                post?.author?._id !== user?._id && (
                    bookmarked ? (
                        <FaBookmark 
                            onClick={bookmarkHandler}
                            size='22px'
                            className='cursor-pointer hover:text-gray-600'
                        />
                    ) : (
                        <FaRegBookmark 
                            onClick={bookmarkHandler}
                            size='22px'
                            className='cursor-pointer hover:text-gray-600'
                        />
                    )
                )
            }
            
        </div>

        
            {
                postLikeCount<=1 ? (
                    <span className='font-medium block mb-2 text-[15px]'>{postLikeCount} like </span>
                ) : (
                    <span className='font-medium block mb-2 text-[15px]'>{postLikeCount} likes </span>
                )
            }
            

        <p>
            <span className='font-medium mr-2'>{post.author?.username}</span>
            {post.caption}
        </p>
        {
            comment.length ? (
                <span onClick={() => {
                dispatch(setSelectedPost(post))
                setOpen(true)
                }}
                className='cursor-pointer text-sm text-gray-400'
                >View all {comment.length} comments</span>
            ) : null
        }
        
        <CommentDialog open={open} setOpen={setOpen} />
        <div className='flex items-center justify-between' >
            <input
            type='text'
            value={text}
            onChange={changeEventHandler}
            placeholder='Add a comment....'
            className='outline-none text-[15px] mt-1 w-full'
            />
            {
                text && <span onClick={commentHandler} className='cursor-pointer text-[#3badf8]'>Post</span>
            }
        </div>
        
    </div>
  )
}

export default Post